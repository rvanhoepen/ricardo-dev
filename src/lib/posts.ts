import { getCollection } from 'astro:content';

/** Blog posts sorted newest first. Drafts are hidden in production builds. */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return posts.toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Average silent reading speed for technical writing, in words per minute. */
const WORDS_PER_MINUTE = 220;

/**
 * Estimated reading time in whole minutes, from a post's raw Markdown/MDX.
 * Skips imports, components and image markup, which nobody reads; code blocks
 * count, since readers skim them too.
 */
export function readingTime(body = '') {
  const text = body
    .replace(/^import .*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\]\([^)]*\)/g, ']');
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.length ?? 0;

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
