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
