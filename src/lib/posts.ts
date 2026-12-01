import { getCollection } from 'astro:content';

/** Blog posts sorted newest first. Drafts are hidden in production builds. */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return posts.toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
