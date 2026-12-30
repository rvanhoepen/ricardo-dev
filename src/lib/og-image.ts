/**
 * Social preview images (1200×630 PNG), rendered at build time.
 *
 * Satori lays out a small element tree into SVG, and sharp turns that into a
 * PNG. Both need Node, which is why the Cloudflare adapter prerenders with
 * `prerenderEnvironment: 'node'` (see astro.config.mjs).
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { ReactElement } from 'react';
import satori, { type Font } from 'satori';
import sharp from 'sharp';
import wawoff2 from 'wawoff2';

import { logoSvg } from '@/lib/favicon';

const WIDTH = 1200;
const HEIGHT = 630;

// Paper, the default light theme.
const colors = {
  bg: '#fbf8f3',
  border: '#e4ddd1',
  text: '#1d1b18',
  muted: '#6b655c',
  accent: '#2f5bea',
  accent2: '#ba470a',
  pink: '#ff7ab6',
};

interface OgImage {
  /** Small label above the title, e.g. "Writing". */
  kicker: string;
  title: string;
  description: string;
  /** Footer line, e.g. the date and reading time. */
  meta?: string;
}

/** Satori reads TTF, OTF and WOFF, but Fontsource ships WOFF2, so decompress it. */
const font = async (pkg: string, file: string) =>
  Buffer.from(
    await wawoff2.decompress(
      await readFile(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file)),
    ),
  );

// Loaded once per build and shared by every image.
let fontsPromise: Promise<Font[]> | undefined;
function loadFonts() {
  fontsPromise ??= (async (): Promise<Font[]> => [
    {
      name: 'Fraunces',
      data: await font('fraunces', 'fraunces-latin-700-normal.woff2'),
      weight: 700,
      style: 'normal',
    },
    {
      name: 'Fraunces',
      data: await font('fraunces', 'fraunces-latin-600-normal.woff2'),
      weight: 600,
      style: 'normal',
    },
    {
      name: 'Inter',
      data: await font('inter', 'inter-latin-400-normal.woff2'),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'Inter',
      data: await font('inter', 'inter-latin-500-normal.woff2'),
      weight: 500,
      style: 'normal',
    },
  ])();
  return fontsPromise;
}

/** A minimal element factory, so the layout below reads like markup. */
function el(
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  props: Record<string, unknown> = {},
): ReactElement {
  return { type, key: null, props: { style, children, ...props } };
}

export async function renderOgImage({ kicker, title, description, meta }: OgImage) {
  const logo = `data:image/svg+xml;base64,${Buffer.from(
    logoSvg({ colors: { bg: colors.accent, fg: '#ffffff' } }),
  ).toString('base64')}`;

  // Long titles step down a size, so they still fit.
  const titleSize = title.length > 60 ? 60 : title.length > 32 ? 72 : 88;

  const header = el('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
    el('img', { width: 56, height: 56 }, undefined, { src: logo, width: 56, height: 56 }),
    el('div', { display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 34 }, [
      el('span', {}, 'ricardo'),
      el('span', { color: colors.muted }, '.dev'),
    ]),
  ]);

  // Grows to fill the space, with its content at the bottom.
  const body = el(
    'div',
    { display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', flexGrow: 1 },
    [
      el(
        'div',
        {
          fontSize: 24,
          fontWeight: 500,
          letterSpacing: 3,
          textTransform: 'uppercase',
          color: colors.accent2,
        },
        kicker,
      ),
      el(
        'div',
        {
          marginTop: 16,
          fontFamily: 'Fraunces',
          fontWeight: 700,
          fontSize: titleSize,
          lineHeight: 1.05,
          letterSpacing: -1,
        },
        title,
      ),
      el(
        'div',
        { marginTop: 24, fontSize: 30, lineHeight: 1.4, color: colors.muted, maxWidth: 980 },
        description,
      ),
    ],
  );

  const footer = el(
    'div',
    {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 36,
      paddingTop: 22,
      borderTop: `2px solid ${colors.border}`,
      fontSize: 24,
      fontWeight: 500,
      color: colors.muted,
    },
    [el('span', {}, meta ?? '')],
  );

  // The same three-colour strip as the site-wide preview image.
  const strip = el('div', { display: 'flex', height: 12 }, [
    el('div', { width: '60%', backgroundColor: colors.accent }),
    el('div', { width: '20%', backgroundColor: colors.accent2 }),
    el('div', { width: '20%', backgroundColor: colors.pink }),
  ]);

  const tree = el(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: colors.bg,
      color: colors.text,
      fontFamily: 'Inter',
    },
    [
      el(
        'div',
        { display: 'flex', flexDirection: 'column', flexGrow: 1, padding: '64px 88px 52px' },
        [header, body, footer],
      ),
      strip,
    ],
  );

  const svg = await satori(tree, { width: WIDTH, height: HEIGHT, fonts: await loadFonts() });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
