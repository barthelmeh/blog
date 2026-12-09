import { fileURLToPath } from 'node:url';
import type { AstroConfig, AstroIntegration } from 'astro';

function resolveProjectRoot(root: AstroConfig['root']): string {
	if (typeof root === 'string') return root;
	if (root instanceof URL) return fileURLToPath(root);
	return process.cwd();
}

export function terrainPregen(): AstroIntegration {
	let projectRoot = process.cwd();

	return {
		name: 'blog-terrain-pregen',
		hooks: {
			'astro:config:done': ({ config }) => {
				projectRoot = resolveProjectRoot(config.root);
			},
			'astro:server:start': async ({ logger }) => {
				const { pregenerateTerrainForPosts } = await import('../lib/terrain-pregen.ts');
				await pregenerateTerrainForPosts(projectRoot, logger, { includeDrafts: true });
			},
			'astro:build:start': async ({ logger }) => {
				const { pregenerateTerrainForPosts } = await import('../lib/terrain-pregen.ts');
				await pregenerateTerrainForPosts(projectRoot, logger, { includeDrafts: false });
			},
		},
	};
}
