import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import type { AstroIntegrationLogger } from 'astro';
import { buildTerrain } from 'generative-graphics/build';

const CONCURRENCY = 3;

function isDraftPost(markdown: string): boolean {
	const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return false;
	return /^draft:\s*true\s*$/m.test(match[1]);
}

function terrainSlugs(projectRoot: string, includeDrafts: boolean): string[] {
	const blogDir = join(projectRoot, 'src/content/blog');
	const files = readdirSync(blogDir).filter((name) => /\.(md|mdx)$/i.test(name));
	const slugs: string[] = [];

	for (const file of files) {
		const markdown = readFileSync(join(blogDir, file), 'utf8');
		if (!includeDrafts && isDraftPost(markdown)) continue;
		slugs.push(basename(file).replace(/\.(md|mdx)$/i, ''));
	}

	return slugs.sort();
}

function terrainDir(projectRoot: string, slug: string): string {
	return join(projectRoot, 'public', 'terrain', slug);
}

function terrainIsCached(projectRoot: string, slug: string): boolean {
	const metaPath = join(terrainDir(projectRoot, slug), 'meta.json');
	if (!existsSync(metaPath)) return false;
	try {
		const meta = JSON.parse(readFileSync(metaPath, 'utf8')) as { slug?: string };
		return meta.slug === slug;
	} catch {
		return false;
	}
}

async function runPool(slugs: string[], worker: (slug: string) => Promise<void>): Promise<void> {
	const queue = [...slugs];
	const poolSize = Math.min(CONCURRENCY, Math.max(slugs.length, 1));
	await Promise.all(
		Array.from({ length: poolSize }, async () => {
			while (queue.length > 0) {
				const slug = queue.shift();
				if (slug) await worker(slug);
			}
		}),
	);
}

export async function pregenerateTerrainForPosts(
	projectRoot: string,
	logger: AstroIntegrationLogger,
	options: { includeDrafts?: boolean } = {},
): Promise<void> {
	const includeDrafts = options.includeDrafts ?? false;
	const slugs = terrainSlugs(projectRoot, includeDrafts);
	const missing = slugs.filter((slug) => !terrainIsCached(projectRoot, slug));
	if (missing.length === 0) {
		logger.info('Terrain assets up to date');
		return;
	}

	logger.info(`Generating terrain for ${missing.length} post(s)…`);
	await runPool(missing, async (slug) => {
		logger.info(`  ${slug}`);
		await buildTerrain(slug, { outDir: terrainDir(projectRoot, slug) });
	});
	logger.info('Terrain generation finished');
}
