import { terrainAssetStatus, terrainSlugs } from '../src/lib/terrain-assets.ts';

const projectRoot = process.cwd();
const slugs = terrainSlugs(projectRoot, false);
const failures: string[] = [];

for (const slug of slugs) {
	const { ok, errors } = terrainAssetStatus(projectRoot, slug);
	if (!ok) {
		failures.push(`${slug}: ${errors.join('; ')}`);
	}
}

if (failures.length > 0) {
	console.error('Missing or invalid terrain assets. Run `pnpm generate:terrain` locally and commit public/terrain/.');
	for (const line of failures) {
		console.error(`  ${line}`);
	}
	process.exit(1);
}

console.log(`Terrain assets OK for ${slugs.length} published post(s).`);
