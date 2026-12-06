/**
 * Geradores dos artefatos de uma marca: CSS do Tailwind v4, tema do NativeWind e tema de login
 * do Keycloak. Funções puras: `files.ts` junta o resultado e a CLI grava em disco.
 */
import { defaultBrand, type Brand } from './brand.js';
import {
  radius,
  semanticColorNames,
  shadows,
  spacing,
  typography,
  type ThemeColors,
} from './tokens.js';

const header = (brand: Brand) =>
  `/* Gerado por @aleatoriosolucoes/design-tokens${
    brand.name === defaultBrand.name ? '' : ` para a marca "${brand.name}"`
  }. Não edite à mão. */`;

const fontStack = (fonts: readonly string[]) =>
  fonts.map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', ');

const varsBlock = (colors: ThemeColors, indent = '  ') =>
  semanticColorNames.map((name) => `${indent}--${name}: ${colors[name]};`).join('\n');

const colorBlocks = ({ themes }: Brand) => `:root {
  color-scheme: light;
  --radius: ${radius.base};
${varsBlock(themes.light)}
}

.dark {
  color-scheme: dark;
${varsBlock(themes.dark)}
}`;

/**
 * `brand.css`: só as variáveis de cor da marca. Importe depois de `@aleatoriosolucoes/ui/styles.css`
 * para trocar o esquema de cores sem repetir o bloco `@theme`.
 */
export function generateBrandCss(brand: Brand): string {
  return `${header(brand)}

${colorBlocks(brand)}
`;
}

/** `tokens.css`: variáveis no formato do shadcn/ui, `.dark` e o bloco `@theme inline` do Tailwind v4. */
export function generateTokensCss(brand: Brand = defaultBrand): string {
  const themeLines = [
    `  --font-sans: ${fontStack(typography.fontFamily.sans)};`,
    `  --font-mono: ${fontStack(typography.fontFamily.mono)};`,
    ...Object.entries(typography.fontSize).flatMap(([key, [size, lineHeight]]) => [
      `  --text-${key}: ${size};`,
      `  --text-${key}--line-height: ${lineHeight};`,
    ]),
    `  --spacing: ${spacing.unit};`,
    `  --spacing-touch: ${spacing.touch};`,
    `  --container-content: ${spacing.content};`,
    `  --radius-sm: ${radius.sm};`,
    `  --radius-md: ${radius.md};`,
    `  --radius-lg: ${radius.lg};`,
    `  --radius-xl: ${radius.xl};`,
    ...Object.entries(shadows).map(([key, value]) => `  --shadow-${key}: ${value};`),
    ...semanticColorNames.map((name) => `  --color-${name}: var(--${name});`),
  ];

  return `${header(brand)}

${colorBlocks(brand)}

@theme inline {
${themeLines.join('\n')}
}
`;
}

/** Tema do NativeWind (Tailwind v3) usado pelo app Expo. Ver README. */
export function generateNativewind(brand: Brand = defaultBrand): {
  esm: string;
  cjs: string;
  dts: string;
  css: string;
} {
  const { themes, palette } = brand;
  const HEADER = header(brand);
  const cssVars = (colors: ThemeColors) =>
    Object.fromEntries(semanticColorNames.map((name) => [`--${name}`, colors[name]]));
  const camel = (name: string) => name.replace(/-([a-z0-9])/g, (_, ch: string) => ch.toUpperCase());
  const rawColors = (colors: ThemeColors) =>
    Object.fromEntries(semanticColorNames.map((name) => [camel(name), colors[name]]));

  const data = {
    themes: {
      light: { '--radius': radius.base, ...cssVars(themes.light) },
      dark: { '--radius': radius.base, ...cssVars(themes.dark) },
    },
    colors: { light: rawColors(themes.light), dark: rawColors(themes.dark) },
    palette,
    preset: {
      darkMode: 'class',
      theme: {
        extend: {
          colors: Object.fromEntries(semanticColorNames.map((name) => [name, `var(--${name})`])),
          borderRadius: { sm: radius.sm, md: radius.md, lg: radius.lg, xl: radius.xl },
          fontFamily: {
            sans: ['Inter', ...typography.fontFamily.sans.slice(2)],
            mono: [...typography.fontFamily.mono],
          },
          fontSize: Object.fromEntries(
            Object.entries(typography.fontSize).map(([k, [size, lh]]) => [
              k,
              [size, { lineHeight: lh }],
            ]),
          ),
          spacing: { touch: spacing.touch },
        },
      },
    },
  };

  const json = JSON.stringify(data, null, 2);
  const esm = `${HEADER}
const tokens = ${json};

export const themes = tokens.themes;
export const colors = tokens.colors;
export const palette = tokens.palette;
export const preset = tokens.preset;
export default preset;
`;
  const cjs = `${HEADER}
'use strict';
const tokens = ${json};

module.exports = tokens.preset;
module.exports.preset = tokens.preset;
module.exports.themes = tokens.themes;
module.exports.colors = tokens.colors;
module.exports.palette = tokens.palette;
`;
  const colorKeys = semanticColorNames.map((name) => `  ${camel(name)}: string;`).join('\n');
  const dts = `${HEADER}
export type ThemeName = 'light' | 'dark';
/** Variáveis CSS (\`--background\` etc.) para \`vars()\` do NativeWind. */
export declare const themes: Record<ThemeName, Record<string, string>>;
/** Cores resolvidas, para APIs que não aceitam variáveis (StatusBar, React Navigation). */
export declare const colors: Record<ThemeName, {
${colorKeys}
}>;
export declare const palette: Record<string, string | Record<string, string>>;
/** Preset do Tailwind (v3) para \`presets: [preset]\` no tailwind.config do app. */
export declare const preset: {
  darkMode: 'class';
  theme: { extend: Record<string, unknown> };
};
export default preset;
`;
  const css = `${HEADER}
:root {
  --radius: ${radius.base};
${varsBlock(themes.light)}
}

.dark:root {
${varsBlock(themes.dark)}
}
`;
  return { esm, cjs, dts, css };
}

/** CSS do tema de login do Keycloak (tema filho de `keycloak.v2`, PatternFly 5). */
export function generateKeycloakCss(brand: Brand = defaultBrand): string {
  const { themes } = brand;
  const pf = (t: ThemeColors) => `  --ds-radius: ${radius.base};
${varsBlock(t).replace(/--/g, '--ds-')}
  --pf-v5-global--FontFamily--text: ${fontStack(typography.fontFamily.sans)};
  --pf-v5-global--FontFamily--heading: ${fontStack(typography.fontFamily.sans)};
  --pf-v5-global--primary-color--100: ${t.primary};
  --pf-v5-global--primary-color--200: ${t.ring};
  --pf-v5-global--link--Color: ${t.primary};
  --pf-v5-global--link--Color--hover: ${t.ring};
  --pf-v5-global--BackgroundColor--100: ${t.card};
  --pf-v5-global--BackgroundColor--200: ${t.background};
  --pf-v5-global--Color--100: ${t.foreground};
  --pf-v5-global--Color--200: ${t['muted-foreground']};
  --pf-v5-global--BorderColor--100: ${t.input};
  --pf-v5-global--danger-color--100: ${t.destructive};
  --pf-v5-global--success-color--100: ${t.success};
  --pf-v5-global--warning-color--100: ${t.warning};
  --pf-v5-global--BorderRadius--sm: ${radius.base};
  --pf-v5-global--BorderRadius--lg: calc(${radius.base} + 4px);`;

  return `${header(brand)}
/*
 * Tema de login do Keycloak. Use em themes/<tema>/login/resources/css/ com
 * theme.properties: parent=keycloak.v2 e styles=css/keycloak.css.
 * A fonte Inter deve ser copiada para resources/fonts/ (ver README do pacote).
 */

:root {
${pf(themes.light)}
}

@media (prefers-color-scheme: dark) {
  :root {
${pf(themes.dark).replace(/^ {2}/gm, '    ')}
  }
}

:root.pf-v5-theme-dark {
${pf(themes.dark)}
}

body,
.pf-v5-c-login {
  font-family: var(--pf-v5-global--FontFamily--text);
  background: var(--ds-background);
  color: var(--ds-foreground);
}

.pf-v5-c-login__main {
  background: var(--ds-card);
  border: 1px solid var(--ds-border);
  border-radius: calc(var(--ds-radius) + 4px);
  box-shadow: ${shadows.md};
}

.pf-v5-c-button.pf-m-primary {
  background: var(--ds-primary);
  color: var(--ds-primary-foreground);
  border-radius: var(--ds-radius);
  min-height: ${spacing.touch};
  font-weight: ${typography.fontWeight.semibold};
}

.pf-v5-c-button.pf-m-primary:hover,
.pf-v5-c-button.pf-m-primary:focus {
  background: var(--ds-ring);
}

.pf-v5-c-form-control {
  border-radius: var(--ds-radius);
  min-height: ${spacing.touch};
}

:focus-visible {
  outline: 2px solid var(--ds-ring);
  outline-offset: 2px;
}
`;
}
