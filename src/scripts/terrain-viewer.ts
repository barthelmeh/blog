import { mountTerrainViewer } from 'generative-graphics/viewer';

const MOBILE_MAX_WIDTH = 799;

function prefersReducedMotion(): boolean {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isNarrowViewport(): boolean {
	return window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`).matches;
}

async function initTerrainViewer(): Promise<void> {
	const canvasHost = document.querySelector<HTMLElement>(
		'.terrain-margin-canvas[data-terrain-slug]',
	);
	if (!canvasHost) return;

	const fallback = canvasHost.parentElement?.querySelector<HTMLImageElement>(
		'.terrain-margin-fallback',
	);
	const slug = canvasHost.dataset.terrainSlug;
	if (!slug) return;

	if (prefersReducedMotion() || isNarrowViewport()) {
		canvasHost.hidden = true;
		return;
	}

	if (fallback) fallback.hidden = true;

	const view = await mountTerrainViewer(canvasHost, {
		metaUrl: `/terrain/${slug}/meta.json`,
		heightsUrl: `/terrain/${slug}/heights.bin`,
		style: 'stipple',
		background: null,
	});

	document.addEventListener('astro:before-preparation', () => view.dispose(), { once: true });
}

initTerrainViewer().catch((error) => {
	console.error('Terrain viewer failed:', error);
	const canvasHost = document.querySelector<HTMLElement>(
		'.terrain-margin-canvas[data-terrain-slug]',
	);
	const fallback = canvasHost?.parentElement?.querySelector<HTMLImageElement>(
		'.terrain-margin-fallback',
	);
	if (canvasHost) canvasHost.hidden = true;
	if (fallback) fallback.hidden = false;
});
