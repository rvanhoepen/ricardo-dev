/**
 * The site logo: an italic Fraunces "r" in a speech bubble, as plain SVG.
 *
 * The glyph is an outline (Fraunces Bold Italic at 100px, baseline at y=0),
 * so it renders the same everywhere without loading a font.
 */
const GLYPH =
  'M5.45-34.1Q4.65-34.5 4.6-35.65Q4.55-36.8 5.45-38.5Q6.95-41.35 9.45-43.45Q11.95-45.55 15.23-46.7Q18.5-47.85 22.25-47.85Q25.65-47.85 27.35-46.35Q29.05-44.85 29.05-42Q29.05-40.05 28.3-37.62Q27.55-35.2 26.53-32.6Q25.5-30 24.65-27.48Q23.8-24.95 23.65-22.85L22.7-23.1Q24.5-29.75 27.05-34.48Q29.6-39.2 32.55-42.15Q35.5-45.1 38.55-46.48Q41.6-47.85 44.4-47.85Q48.9-47.85 51.28-45.1Q53.65-42.35 53.5-37.9Q53.35-34.05 51.83-31.33Q50.3-28.6 47.95-27.15Q45.6-25.7 42.9-25.7Q39.9-25.7 38.58-27.03Q37.25-28.35 37.25-30Q37.25-31.3 37.68-32.5Q38.1-33.7 38.1-34.95Q38.1-36.05 37.55-36.65Q37-37.25 36.05-37.25Q34.55-37.25 32.8-35.62Q31.05-34 29.15-30.37Q27.25-26.75 25.2-20.7Q24-17.2 23.5-15.03Q23-12.85 23-11.1Q23-9.45 23.7-8.68Q24.4-7.9 25.1-7.15Q25.8-6.4 25.8-4.8Q25.8-3.05 24.08-1.65Q22.35-0.25 18.95 0.55Q15.55 1.35 10.4 1.35Q7 1.35 5.4-0.02Q3.8-1.4 3.78-4.03Q3.75-6.65 5.1-10.3L12.2-30.25Q13.5-33.85 13.13-35.25Q12.75-36.65 11.6-36.65Q10.95-36.65 10.25-36.3Q9.55-35.95 8.55-35Q7.45-34.15 6.78-33.98Q6.1-33.8 5.45-34.1Z';

/** Centre of the glyph's bounding box. */
const GLYPH_CENTER = { x: 28.64, y: -23.25 };

/**
 * A 64×64 rounded square with a tighter bottom-left corner, matching the
 * header logo (border-radius: 0.6rem 0.6rem 0.6rem 0.15rem on a 2.1rem box).
 */
const BUBBLE =
  'M18 0H46A18 18 0 0 1 64 18V46A18 18 0 0 1 46 64H4.5A4.5 4.5 0 0 1 0 59.5V18A18 18 0 0 1 18 0Z';

export interface LogoColors {
  /** Bubble colour (the theme's accent). */
  bg: string;
  /** Letter colour (the theme's on-accent colour). */
  fg: string;
}

interface LogoOptions {
  /** Colours for the default state. */
  colors: LogoColors;
  /** Optional colours for `prefers-color-scheme: dark`. */
  dark?: LogoColors;
  /**
   * `bubble` (default): the speech-bubble shape on a transparent background.
   * `square`: full-bleed background, for icons the OS masks itself (iOS, Android).
   */
  shape?: 'bubble' | 'square';
  /** Glyph size relative to the 64px box. */
  scale?: number;
}

export function logoSvg({ colors, dark, shape = 'bubble', scale = 0.74 }: LogoOptions) {
  const tx = round(32 - GLYPH_CENTER.x * scale);
  const ty = round(32 - GLYPH_CENTER.y * scale);

  const style = dark
    ? `<style>.bg{fill:${colors.bg}}.fg{fill:${colors.fg}}@media (prefers-color-scheme:dark){.bg{fill:${dark.bg}}.fg{fill:${dark.fg}}}</style>`
    : `<style>.bg{fill:${colors.bg}}.fg{fill:${colors.fg}}</style>`;

  const background =
    shape === 'square'
      ? '<rect class="bg" width="64" height="64"/>'
      : `<path class="bg" d="${BUBBLE}"/>`;

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    style,
    background,
    `<path class="fg" transform="translate(${tx} ${ty}) scale(${scale})" d="${GLYPH}"/>`,
    '</svg>',
  ].join('');
}

function round(n: number) {
  return Math.round(n * 100) / 100;
}
