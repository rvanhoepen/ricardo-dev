// @ts-check
import mdx from '@astrojs/mdx';
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from '@shikijs/transformers';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://ricardo.dev',
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      // Both palettes are emitted as CSS variables (--shiki-light / --shiki-dark)
      // and picked with light-dark() in global.css, so code follows the site theme.
      themes: { light: 'github-light', dark: 'github-dark' },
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
