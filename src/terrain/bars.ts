import * as THREE from 'three';
import { createStippleMaterial } from './stipple-material';

export const RELIEF_SCALE = 0.35;

export type TerrainMeta = {
	width: number;
	height: number;
	elevationMin: number;
	elevationMax: number;
	bbox: {
		lonWest: number;
		lonEast: number;
		latNorth: number;
		latSouth: number;
	};
};

function tileSize(bbox: TerrainMeta['bbox']): { sizeX: number; sizeZ: number } {
	const lonSpan = bbox.lonEast - bbox.lonWest;
	const latSpan = bbox.latNorth - bbox.latSouth;
	const max = Math.max(lonSpan, latSpan);
	return { sizeX: lonSpan / max, sizeZ: latSpan / max };
}

export function buildBars(
	heights: Float32Array,
	meta: TerrainMeta,
	options: {
		barFill?: number;
		ink?: THREE.ColorRepresentation;
		paper?: THREE.ColorRepresentation;
	} = {},
): { object: THREE.InstancedMesh; sizeX: number; sizeZ: number } {
	const { width, height, elevationMin, elevationMax, bbox } = meta;
	const range = elevationMax - elevationMin || 1;
	const { sizeX, sizeZ } = tileSize(bbox);
	const cellX = sizeX / width;
	const cellZ = sizeZ / height;
	const barFill = options.barFill ?? 0.88;
	const barX = cellX * barFill;
	const barZ = cellZ * barFill;
	const count = width * height;

	const geometry = new THREE.BoxGeometry(1, 1, 1);
	const material = createStippleMaterial({
		reliefScale: RELIEF_SCALE,
		palette: 'dark-on-light',
		ink: options.ink,
		paper: options.paper,
	});
	const bars = new THREE.InstancedMesh(geometry, material, count);
	const dummy = new THREE.Object3D();

	let i = 0;
	for (let row = 0; row < height; row++) {
		for (let col = 0; col < width; col++) {
			const h = heights[row * width + col] ?? 0;
			const t = (h - elevationMin) / range;
			const barH = Math.max(t * RELIEF_SCALE, 0.0008);
			const x = -sizeX / 2 + (col + 0.5) * cellX;
			const z = -sizeZ / 2 + (height - 1 - row + 0.5) * cellZ;

			dummy.position.set(x, barH / 2, z);
			dummy.scale.set(barX, barH, barZ);
			dummy.rotation.set(0, 0, 0);
			dummy.updateMatrix();
			bars.setMatrixAt(i, dummy.matrix);
			i++;
		}
	}

	bars.instanceMatrix.needsUpdate = true;
	bars.frustumCulled = false;
	return { object: bars, sizeX, sizeZ };
}
