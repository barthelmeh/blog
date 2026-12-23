import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { terrainAssetStatus, terrainDir, terrainSlugs } from '../src/lib/terrain-assets.ts';

type BuildTerrain = (
	slug: string,
	options: { outDir: string },
) => Promise<{ z: number; x: number; y: number }>;

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const force = process.argv.includes('--force');
const siblingRoot = resolve(projectRoot, '../generative-graphics');
const siblingBuild = join(siblingRoot, 'lib/build-terrain.js');

if (!existsSync(siblingBuild)) {
	console.error(
		`generative-graphics not found at ${siblingRoot}. Clone it as a sibling of this repo, then retry.`,
	);
	process.exit(1);
}

const { buildTerrain } = (await import(pathToFileURL(siblingBuild).href)) as {
	buildTerrain: BuildTerrain;
};

const slugs = terrainSlugs(projectRoot, true);
const missing = slugs.filter((slug) => force || !terrainAssetStatus(projectRoot, slug).ok);

if (missing.length === 0) {
	console.log(`Terrain assets up to date for ${slugs.length} post(s).`);
	process.exit(0);
}

console.log(`Generating terrain for ${missing.length} post(s)…`);
for (const slug of missing) {
	const outDir = terrainDir(projectRoot, slug);
	const meta = await buildTerrain(slug, { outDir });
	console.log(`  ${slug} → tile ${meta.z}/${meta.x}/${meta.y}`);
}
console.log('Done. Commit public/terrain/<slug>/ with the post.');
