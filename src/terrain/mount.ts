import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildBars, RELIEF_SCALE, type TerrainMeta } from './bars';

function frameCamera(
	camera: THREE.PerspectiveCamera,
	controls: OrbitControls,
	sizeX: number,
	sizeZ: number,
): void {
	const span = Math.max(sizeX, sizeZ);
	const dist = span * 1.95;
	const targetY = RELIEF_SCALE * 0.38;

	controls.target.set(0, targetY, 0);

	const spherical = new THREE.Spherical(dist, (70 * Math.PI) / 180, (-3 * Math.PI) / 4);
	camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
	controls.minDistance = span * 0.85;
	controls.maxDistance = span * 6;
	controls.update();
}

function cssColor(variable: string, fallback: string): THREE.Color {
	const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
	return new THREE.Color(value || fallback);
}

export async function mountTerrainViewer(
	container: HTMLElement,
	options: { metaUrl: string; heightsUrl: string },
): Promise<{ dispose: () => void }> {
	const [metaRes, heightsRes] = await Promise.all([
		fetch(options.metaUrl),
		fetch(options.heightsUrl),
	]);
	if (!metaRes.ok) throw new Error(`meta.json: ${metaRes.status}`);
	if (!heightsRes.ok) throw new Error(`heights.bin: ${heightsRes.status}`);

	const meta = (await metaRes.json()) as TerrainMeta;
	if (!meta?.bbox || !meta.width || !meta.height) {
		throw new Error('meta.json is missing bbox, width, or height');
	}
	const heights = new Float32Array(await heightsRes.arrayBuffer());
	const expected = meta.width * meta.height;
	if (heights.length !== expected) {
		throw new Error(`heights.bin: expected ${expected} floats, got ${heights.length}`);
	}

	const paper = cssColor('--paper', '#f3f4f2');
	const ink = cssColor('--ink', '#1c2422');
	const { object: terrain, sizeX, sizeZ } = buildBars(heights, meta, { paper, ink });

	const scene = new THREE.Scene();
	scene.background = null;
	scene.add(terrain);

	const camera = new THREE.PerspectiveCamera(42, 1, 0.01, 100);
	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	container.replaceChildren(renderer.domElement);

	const controls = new OrbitControls(camera, renderer.domElement);
	controls.enablePan = false;
	controls.enableDamping = true;
	controls.dampingFactor = 0.08;
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	controls.autoRotate = !reduceMotion;
	controls.autoRotateSpeed = 0.6;
	if (controls.autoRotate) {
		controls.addEventListener('start', () => {
			controls.autoRotate = false;
		});
		controls.addEventListener('end', () => {
			controls.autoRotate = true;
		});
	}
	frameCamera(camera, controls, sizeX, sizeZ);

	function resize() {
		const w = container.clientWidth;
		const h = container.clientHeight;
		if (w === 0 || h === 0) return;
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		renderer.setSize(w, h, false);
	}

	const ro = new ResizeObserver(resize);
	ro.observe(container);
	resize();

	let frame = 0;
	function animate() {
		frame = requestAnimationFrame(animate);
		controls.update();
		renderer.render(scene, camera);
	}
	animate();

	return {
		dispose() {
			cancelAnimationFrame(frame);
			ro.disconnect();
			controls.dispose();
			terrain.geometry.dispose();
			terrain.material.dispose();
			renderer.dispose();
			renderer.domElement.remove();
		},
	};
}
