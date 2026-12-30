import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';

import { site } from '@/data/site';
import { getPublishedPosts } from '@/lib/posts';

export const GET: APIRoute = async (context) => {
  // Drafts are already excluded from production builds by getPublishedPosts().
  const posts = await getPublishedPosts();

  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
    stylesheet: false,
  });
};
