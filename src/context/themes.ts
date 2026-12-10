// Theme definitions, kept apart from the provider so React Fast Refresh
// can hot-reload ThemeProvider.tsx (it only works on component-only files).
export type Theme = {
  id: string;
  name: string;
  isDark: boolean;
  primary: string;
  accent: string;
  background: string;
  text: string;
  onPrimary?: string; // text on primary-filled surfaces; defaults to white
  mono?: boolean; // pure black & white — neutral grays instead of slate, no hero blobs (see index.css)
};

export const themes: Theme[] = [
  // Light Themes
  {
    id: 'arctic-light',
    name: 'Arctic',
    isDark: false,
    primary: '#0891B2',
    accent: '#22D3EE',
    background: '#FFFFFF',
    text: '#1E293B',
  },
  {
    id: 'solar-light',
    name: 'Solar',
    isDark: false,
    primary: '#D97706',
    accent: '#F97316',
    background: '#FFFFFF',
    text: '#1C1917',
  },
  {
    id: 'crimson-light',
    name: 'Crimson',
    isDark: false,
    primary: '#DC2626',
    accent: '#F43F5E',
    background: '#FFFFFF',
    text: '#111827',
  },
  {
    id: 'ink-light',
    name: 'Ink',
    isDark: false,
    mono: true,
    primary: '#171717',
    accent: '#171717',
    background: '#FFFFFF',
    text: '#0A0A0A',
  },
  // Dark Themes — muted, calm, easy on the eyes
  {
    id: 'midnight-dark',
    name: 'Midnight',
    isDark: true,
    primary: '#7AA2F7',
    accent: '#9ECEFF',
    background: '#0F172A',
    text: '#C0CAF5',
  },
  {
    id: 'haze-dark',
    name: 'Haze',
    isDark: true,
    primary: '#A385C0',
    accent: '#BDA3D8',
    background: '#0F172A',
    text: '#E4D9F4',
  },
  {
    id: 'jade-dark',
    name: 'Jade',
    isDark: true,
    primary: '#5FAD8B',
    accent: '#7EC4A4',
    background: '#0F172A',
    text: '#D4EDE3',
  },
  {
    id: 'chalk-dark',
    name: 'Chalk',
    isDark: true,
    mono: true,
    primary: '#FAFAFA',
    accent: '#FAFAFA',
    onPrimary: '#0A0A0A',
    background: '#0A0A0A',
    text: '#FAFAFA',
  },
];
