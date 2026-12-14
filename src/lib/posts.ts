import { getCollection } from 'astro:content';

// Rascunhos (draft: true) aparecem só no `npm run dev`, nunca no build final.
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
