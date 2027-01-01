import cloudflare from '@astrojs/cloudflare';
// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from '@shikijs/transformers';
import { defineConfig, envField, fontProviders } from 'astro/config';

import { hastExternalLinks } from './src/markdown/external-links';

if (process.env.NODE_ENV === 'production' && !process.env.PUBLIC_TURNSTILE_SITE_KEY) {
  console.warn(
    '⚠ PUBLIC_TURNSTILE_SITE_KEY is not set: the contact form uses the Turnstile test key.',
  );
}

// https://astro.build/config
export default defineConfig({
  site: 'https://ricardo.dev',
  // Pages stay static; only the contact form action runs on the Worker.
  adapter: cloudflare({
    // Optimise images at build time. Every page is prerendered, so there's no
    // need for the Cloudflare Images binding at runtime.
    imageService: 'compile',
    // Prerender in Node rather than workerd, so build-time code can use Node
    // libraries: the social preview images are drawn with satori and sharp.
    prerenderEnvironment: 'node',
  }),
  // No sessions, so no KV namespace to provision.
  session: false,
  build: {
    // Inline all CSS, so a page can render from its first response without
    // waiting for a stylesheet. Most visits are a single page from a shared
    // link, so that beats caching a few KB across pages.
    inlineStylesheets: 'always',
  },
  env: {
    schema: {
      // Public Turnstile site key, baked into the page at build time. The
      // default is Cloudflare's test key, which always passes; set the real
      // key in the build environment for production.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({
        context: 'client',
        access: 'public',
        default: '1x00000000000000000000AA',
      }),
    },
  },
  integrations: [
    mdx(),
    sitemap({
      // Favicons and the 404 page don't belong in search results.
      filter: (page) =>
        !page.includes('/favicons/') && !page.includes('/og/') && !page.endsWith('/404/'),
    }),
  ],
  markdown: {
    // Sätteri is Astro's default processor; it's set here to add the plugin that
    // opens external links in a new tab. MDX uses the same processor.
    processor: satteri({ hastPlugins: [hastExternalLinks] }),
    shikiConfig: {
      // Both palettes are emitted as CSS variables (--shiki-light / --shiki-dark)
      // and picked with light-dark() in global.css, so code follows the site theme.
      // The high-contrast light theme keeps every token at 4.5:1 or more on the
      // cream code background; the regular one drops to 3:1.
      themes: { light: 'github-light-high-contrast', dark: 'github-dark' },
      defaultColor: false,
      transformers: [
        transformerMetaHighlight(), // ```js {2,4-5}
        transformerNotationHighlight(), // // [!code highlight]
        transformerNotationDiff(), // // [!code ++] and // [!code --]
      ],
    },
  },
  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-display',
      provider: fontProviders.fontsource(),
      weights: ['100 900'],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Inter',
      cssVariable: '--font-body',
      provider: fontProviders.fontsource(),
      weights: ['100 900'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
