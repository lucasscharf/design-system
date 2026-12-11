/**
 * Fonte única dos tokens do design system.
 *
 * Tudo o que é visual (cores, tipografia, raios, espaçamentos, sombras) nasce aqui e é
 * gerado para CSS (web e site), NativeWind (mobile) e o tema de login do Keycloak por
 * `generate.ts`. Nunca use valores fora destes tokens nos componentes.
 */

type Shade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

/** Escala completa de uma cor, do tom mais claro (50) ao mais escuro (950). */
export type ColorScale = Record<Shade, string>;
/** Escala reduzida das cores de estado (sucesso, alerta, crítico). */
export type StatusScale = Record<50 | 300 | 400 | 700 | 800 | 950, string>;

export type Palette = {
  neutral: ColorScale;
  primary: ColorScale;
  success: StatusScale;
  warning: StatusScale;
  critical: StatusScale;
  white: string;
};

/** Paleta padrão. Use os papéis semânticos de `themes` nos componentes, não estas cores. */
export const palette = {
  neutral: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#576579',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#0b1220',
  },
  /** Azul petróleo: sóbrio e confiável, adequado a finanças. */
  primary: {
    50: '#e6f4f7',
    100: '#d6eff4',
    200: '#b0dfe9',
    300: '#7cc6d8',
    400: '#42a5bf',
    500: '#2589a5',
    600: '#1b6e8a',
    700: '#195a71',
    800: '#1a4b5e',
    900: '#1b3442',
    950: '#0b2836',
  },
  success: {
    50: '#dcfce7',
    300: '#86efac',
    400: '#4ade80',
    700: '#15803d',
    800: '#166534',
    950: '#173b2a',
  },
  warning: {
    50: '#fef3c7',
    300: '#fcd34d',
    400: '#fbbf24',
    700: '#b45309',
    800: '#92400e',
    950: '#3b2a0c',
  },
  critical: {
    50: '#fee2e2',
    300: '#fca5a5',
    400: '#f87171',
    700: '#b91c1c',
    800: '#991b1b',
    950: '#3f1a1d',
  },
  white: '#ffffff',
} as const satisfies Palette;

/** Papéis semânticos, no formato de variáveis do shadcn/ui (sem o prefixo `--`). */
export const semanticColorNames = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'destructive-subtle',
  'destructive-subtle-foreground',
  'success',
  'success-foreground',
  'success-subtle',
  'success-subtle-foreground',
  'warning',
  'warning-foreground',
  'warning-subtle',
  'warning-subtle-foreground',
  'border',
  'input',
  'ring',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'sidebar',
  'sidebar-foreground',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-border',
  'sidebar-ring',
] as const;

export type SemanticColorName = (typeof semanticColorNames)[number];
export type ThemeColors = Record<SemanticColorName, string>;
export type ThemeName = 'light' | 'dark';

/**
 * Monta os temas claro e escuro a partir de uma paleta. Os poucos valores fixos (campo, cartão
 * e borda no escuro) são neutros ajustados à mão para o contraste; uma marca que troque os
 * neutros corrige esses papéis em `overrides` (ver `defineBrand`).
 */
export function createThemes(source: Palette): Record<ThemeName, ThemeColors> {
  const { neutral: n, primary: p, success: s, warning: w, critical: c, white } = source;
  return {
    light: {
      background: white,
      foreground: n[900],
      card: white,
      'card-foreground': n[900],
      popover: white,
      'popover-foreground': n[900],
      primary: p[700],
      'primary-foreground': white,
      secondary: n[100],
      'secondary-foreground': n[800],
      muted: n[100],
      'muted-foreground': n[600],
      accent: p[50],
      'accent-foreground': p[700],
      destructive: c[700],
      'destructive-foreground': white,
      'destructive-subtle': c[50],
      'destructive-subtle-foreground': c[800],
      success: s[700],
      'success-foreground': white,
      'success-subtle': s[50],
      'success-subtle-foreground': s[800],
      warning: w[700],
      'warning-foreground': white,
      'warning-subtle': w[50],
      'warning-subtle-foreground': w[800],
      border: n[200],
      input: '#8592a6',
      ring: p[600],
      'chart-1': p[700],
      'chart-2': p[500],
      'chart-3': s[700],
      'chart-4': w[700],
      'chart-5': n[500],
      sidebar: n[50],
      'sidebar-foreground': n[900],
      'sidebar-primary': p[700],
      'sidebar-primary-foreground': white,
      'sidebar-accent': p[50],
      'sidebar-accent-foreground': p[700],
      'sidebar-border': n[200],
      'sidebar-ring': p[600],
    },
    dark: {
      background: n[950],
      foreground: n[100],
      card: '#111a2b',
      'card-foreground': n[100],
      popover: '#111a2b',
      'popover-foreground': n[100],
      primary: p[300],
      'primary-foreground': p[950],
      secondary: n[800],
      'secondary-foreground': n[100],
      muted: n[800],
      'muted-foreground': n[400],
      accent: p[900],
      'accent-foreground': p[200],
      destructive: c[400],
      'destructive-foreground': n[950],
      'destructive-subtle': c[950],
      'destructive-subtle-foreground': c[300],
      success: s[400],
      'success-foreground': n[950],
      'success-subtle': s[950],
      'success-subtle-foreground': s[300],
      warning: w[400],
      'warning-foreground': n[950],
      'warning-subtle': w[950],
      'warning-subtle-foreground': w[300],
      border: '#273449',
      input: '#5f6f86',
      ring: p[400],
      'chart-1': p[300],
      'chart-2': p[400],
      'chart-3': s[400],
      'chart-4': w[400],
      'chart-5': n[400],
      sidebar: '#0e1626',
      'sidebar-foreground': n[100],
      'sidebar-primary': p[300],
      'sidebar-primary-foreground': p[950],
      'sidebar-accent': p[900],
      'sidebar-accent-foreground': p[200],
      'sidebar-border': '#273449',
      'sidebar-ring': p[400],
    },
  };
}

/** Temas da paleta padrão. */
export const themes: Record<ThemeName, ThemeColors> = createThemes(palette);

/**
 * Pares que precisam passar no contraste WCAG 2.1 AA, em todos os temas.
 * Texto: 4.5:1. Componentes de interface (borda de campo, anel de foco): 3:1.
 */
export const contrastPairs: ReadonlyArray<{
  foreground: SemanticColorName;
  background: SemanticColorName;
  min: number;
}> = [
  { foreground: 'foreground', background: 'background', min: 4.5 },
  { foreground: 'card-foreground', background: 'card', min: 4.5 },
  { foreground: 'popover-foreground', background: 'popover', min: 4.5 },
  { foreground: 'primary-foreground', background: 'primary', min: 4.5 },
  { foreground: 'primary', background: 'background', min: 4.5 },
  { foreground: 'primary', background: 'card', min: 4.5 },
  { foreground: 'secondary-foreground', background: 'secondary', min: 4.5 },
  { foreground: 'muted-foreground', background: 'muted', min: 4.5 },
  { foreground: 'muted-foreground', background: 'background', min: 4.5 },
  { foreground: 'muted-foreground', background: 'card', min: 4.5 },
  { foreground: 'accent-foreground', background: 'accent', min: 4.5 },
  { foreground: 'destructive-foreground', background: 'destructive', min: 4.5 },
  { foreground: 'destructive', background: 'background', min: 4.5 },
  { foreground: 'destructive-subtle-foreground', background: 'destructive-subtle', min: 4.5 },
  { foreground: 'success-foreground', background: 'success', min: 4.5 },
  { foreground: 'success', background: 'background', min: 4.5 },
  { foreground: 'success-subtle-foreground', background: 'success-subtle', min: 4.5 },
  { foreground: 'warning-foreground', background: 'warning', min: 4.5 },
  { foreground: 'warning', background: 'background', min: 4.5 },
  { foreground: 'warning-subtle-foreground', background: 'warning-subtle', min: 4.5 },
  { foreground: 'sidebar-foreground', background: 'sidebar', min: 4.5 },
  { foreground: 'sidebar-primary-foreground', background: 'sidebar-primary', min: 4.5 },
  { foreground: 'sidebar-accent-foreground', background: 'sidebar-accent', min: 4.5 },
  { foreground: 'muted-foreground', background: 'sidebar', min: 4.5 },
  { foreground: 'chart-1', background: 'background', min: 3 },
  { foreground: 'chart-1', background: 'card', min: 3 },
  { foreground: 'chart-2', background: 'background', min: 3 },
  { foreground: 'chart-2', background: 'card', min: 3 },
  { foreground: 'chart-3', background: 'background', min: 3 },
  { foreground: 'chart-3', background: 'card', min: 3 },
  { foreground: 'chart-4', background: 'background', min: 3 },
  { foreground: 'chart-4', background: 'card', min: 3 },
  { foreground: 'chart-5', background: 'background', min: 3 },
  { foreground: 'chart-5', background: 'card', min: 3 },
  { foreground: 'input', background: 'background', min: 3 },
  { foreground: 'input', background: 'card', min: 3 },
  { foreground: 'ring', background: 'background', min: 3 },
  { foreground: 'ring', background: 'card', min: 3 },
];

export const typography = {
  fontFamily: {
    sans: ['Inter Variable', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
  },
  /** [tamanho, altura de linha]. Base de 16 px para leitura confortável no celular. */
  fontSize: {
    xs: ['0.75rem', '1rem'],
    sm: ['0.875rem', '1.25rem'],
    base: ['1rem', '1.5rem'],
    lg: ['1.125rem', '1.75rem'],
    xl: ['1.25rem', '1.75rem'],
    '2xl': ['1.5rem', '2rem'],
    '3xl': ['1.875rem', '2.25rem'],
    '4xl': ['2.25rem', '2.5rem'],
    '5xl': ['3rem', '1.1'],
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

/** Raio base do shadcn/ui (`--radius`); os demais são derivados dele. */
export const radius = {
  base: '0.625rem',
  sm: 'calc(var(--radius) - 4px)',
  md: 'calc(var(--radius) - 2px)',
  lg: 'var(--radius)',
  xl: 'calc(var(--radius) + 4px)',
  full: '9999px',
} as const;

export const spacing = {
  /** Unidade do Tailwind v4 (`p-4` = 4 x unidade). */
  unit: '0.25rem',
  /** Área mínima de toque (44 px, WCAG). Classe `min-h-touch`, `size-touch`. */
  touch: '2.75rem',
  /** Largura máxima de conteúdo de páginas. */
  content: '72rem',
} as const;

export const shadows = {
  xs: '0 1px 2px 0 rgb(15 23 42 / 0.05)',
  sm: '0 1px 3px 0 rgb(15 23 42 / 0.08), 0 1px 2px -1px rgb(15 23 42 / 0.08)',
  md: '0 4px 6px -1px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.08)',
  lg: '0 10px 15px -3px rgb(15 23 42 / 0.08), 0 4px 6px -4px rgb(15 23 42 / 0.08)',
} as const;

/** Luminância relativa de uma cor `#rrggbb` (WCAG 2.1). */
export function relativeLuminance(hex: string): number {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match?.[1]) throw new Error(`Cor inválida: ${hex}`);
  const value = match[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const channel = Number.parseInt(value.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste WCAG entre duas cores `#rrggbb`. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x) as [
    number,
    number,
  ];
  return (hi + 0.05) / (lo + 0.05);
}
