import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

export const TERRAIN_FILES = ['meta.json', 'heights.bin', 'height-map.png'] as const;

export type TerrainMeta = {
	slug?: string;
	width?: number;
	height?: number;
};

export function terrainDir(projectRoot: string, slug: string): string {
	return join(projectRoot, 'public', 'terrain', slug);
}

function isDraftPost(markdown: string): boolean {
	const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return false;
	return /^draft:\s*true\s*$/m.test(match[1]);
}

/** Post slugs from markdown filenames. Production verify skips `draft: true`. */
export function terrainSlugs(projectRoot: string, includeDrafts: boolean): string[] {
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

export function terrainAssetStatus(
	projectRoot: string,
	slug: string,
): { ok: boolean; errors: string[] } {
	const dir = terrainDir(projectRoot, slug);
	const errors: string[] = [];

	for (const file of TERRAIN_FILES) {
		if (!existsSync(join(dir, file))) errors.push(`missing ${file}`);
	}
	if (errors.length > 0) return { ok: false, errors };

	try {
		const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8')) as TerrainMeta;
		if (meta.slug !== slug) errors.push(`meta.slug is ${JSON.stringify(meta.slug)}`);
		const { width, height } = meta;
		if (!width || !height) {
			errors.push('meta.json is missing width or height');
		} else {
			const expected = width * height * 4;
			const size = statSync(join(dir, 'heights.bin')).size;
			if (size !== expected) {
				errors.push(`heights.bin is ${size} bytes, expected ${expected}`);
			}
		}
	} catch (error) {
		errors.push(`invalid meta.json: ${error instanceof Error ? error.message : String(error)}`);
	}

	return { ok: errors.length === 0, errors };
}
