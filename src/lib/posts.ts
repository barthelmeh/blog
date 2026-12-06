import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts stay visible while developing. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection(
		'blog',
		({ data }) => import.meta.env.DEV || data.draft !== true,
	);

	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** A quiet reading-time label, rounded to the nearest minute. */
export function readingTime(body: string | undefined): string {
	const words = body?.trim().split(/\s+/).filter(Boolean).length ?? 0;
	const minutes = Math.max(1, Math.round(words / 220));
	return `${minutes} min`;
}
