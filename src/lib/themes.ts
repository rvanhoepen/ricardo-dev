import type { LogoColors } from '@/lib/favicon';

interface Theme {
  id: string;
  label: string;
  /** Background and accent, shown as a split circle in the theme menu. */
  swatch: [string, string];
  /** Favicon colours: the accent, and the text colour used on it. */
  logo: LogoColors;
}

const paperLogo: LogoColors = { bg: '#2f5bea', fg: '#ffffff' };
const inkLogo: LogoColors = { bg: '#8aa4ff', fg: '#10121a' };

export const themes = [
  // System follows the OS; its favicon switches with a media query.
  { id: 'system', label: 'System', swatch: ['#fbf8f3', '#16171b'], logo: paperLogo },
  { id: 'light', label: 'Paper', swatch: ['#fbf8f3', '#2f5bea'], logo: paperLogo },
  { id: 'dark', label: 'Ink', swatch: ['#16171b', '#8aa4ff'], logo: inkLogo },
  {
    id: 'marmalade',
    label: 'Marmalade',
    swatch: ['#fff4e0', '#e2560b'],
    logo: { bg: '#b94405', fg: '#fff8ee' },
  },
  {
    id: 'nightswim',
    label: 'Night swim',
    swatch: ['#0b1730', '#ff7ab6'],
    logo: { bg: '#ff7ab6', fg: '#0b1730' },
  },
] as const satisfies readonly Theme[];

export type ThemeId = (typeof themes)[number]['id'];

export const THEME_STORAGE_KEY = 'theme';

export const systemLogo = { colors: paperLogo, dark: inkLogo };
