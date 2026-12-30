import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: ['**/*.{md,mdx}', '!**/_*'] }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: ['**/*.{md,mdx}', '!**/_*'] }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      summary: z.string(),
      stack: z.array(z.string()).default([]),
      links: z
        .object({
          live: z.url().optional(),
          repo: z.url().optional(),
        })
        .default({}),
      status: z.enum(['active', 'maintained', 'archived']).default('active'),
      startDate: z.coerce.date(),
      /** Pinned projects show on the homepage and first on /projects/. */
      pinned: z.boolean().default(false),
      /** Position among pinned projects, lowest first. Unordered ones go last, newest first. */
      order: z.number().int().optional(),
      /**
       * Square logo, e.g. ../../assets/projects/name.svg, or `site` for this
       * site's own logo in the current theme's colours. Without one, the
       * project's initial is shown.
       */
      logo: z.union([z.literal('site'), image()]).optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, projects };
