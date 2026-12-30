import type { APIRoute, GetStaticPaths } from 'astro';

import { formatDate } from '@/lib/format';
import { renderOgImage } from '@/lib/og-image';
import { getPublishedPosts, readingTime } from '@/lib/posts';
import { getPublishedProjects } from '@/lib/projects';

/** One social preview image per post and project, at /og/blog/<id>.png and /og/projects/<id>.png. */
export const getStaticPaths = (async () => {
  const posts = (await getPublishedPosts()).map((post) => ({
    params: { slug: `blog/${post.id}` },
    props: {
      kicker: 'Writing',
      title: post.data.title,
      description: post.data.description,
      meta: `${formatDate(post.data.pubDate)} · ${readingTime(post.body)} min read`,
    },
  }));

  const projects = (await getPublishedProjects()).map((project) => ({
    params: { slug: `projects/${project.id}` },
    props: {
      kicker: 'Project',
      title: project.data.name,
      description: project.data.summary,
      meta: project.data.stack.join(' · '),
    },
  }));

  return [...posts, ...projects];
}) satisfies GetStaticPaths;

type Props = Parameters<typeof renderOgImage>[0];

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(new Uint8Array(await renderOgImage(props)), {
    headers: { 'Content-Type': 'image/png' },
  });
