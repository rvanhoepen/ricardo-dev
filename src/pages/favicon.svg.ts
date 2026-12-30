import type { APIRoute } from 'astro';

import { logoSvg } from '@/lib/favicon';
import { systemLogo } from '@/lib/themes';

/** Default favicon: follows the OS light/dark setting, like the System theme. */
export const GET: APIRoute = () =>
  new Response(logoSvg(systemLogo), { headers: { 'Content-Type': 'image/svg+xml' } });
