import type { APIRoute, GetStaticPaths } from 'astro';

import { logoSvg } from '@/lib/favicon';
import { systemLogo, themes } from '@/lib/themes';

/** One favicon per theme, swapped in by the theme picker. */
export const getStaticPaths = (() =>
  themes.map((theme) => ({
    params: { theme: theme.id },
    props: { theme },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<{ theme: (typeof themes)[number] }> = ({ props }) => {
  const svg =
    props.theme.id === 'system' ? logoSvg(systemLogo) : logoSvg({ colors: props.theme.logo });
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
