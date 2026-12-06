import { describe, expect, it } from 'vitest';

import { generateKeycloakCss, generateNativewind, generateTokensCss } from './generate.js';
import {
  contrastPairs,
  contrastRatio,
  semanticColorNames,
  themes,
  type ThemeName,
} from './tokens.js';

describe('contraste WCAG 2.1 AA', () => {
  const cases = (Object.keys(themes) as ThemeName[]).flatMap((theme) =>
    contrastPairs.map((pair) => ({ theme, ...pair })),
  );

  it.each(cases)(
    '$theme: $foreground sobre $background >= $min',
    ({ theme, foreground, background, min }) => {
      const ratio = contrastRatio(themes[theme][foreground], themes[theme][background]);
      expect(ratio).toBeGreaterThanOrEqual(min);
    },
  );

  it('calcula razões conhecidas', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
  });
});

describe('temas', () => {
  it('claro e escuro definem todos os papéis com cores #rrggbb', () => {
    for (const theme of Object.values(themes)) {
      for (const name of semanticColorNames) {
        expect(theme[name]).toMatch(/^#[0-9a-f]{6}$/i);
      }
    }
  });
});

describe('geradores', () => {
  it('tokens.css tem :root, .dark e @theme inline no formato do shadcn/ui', () => {
    const css = generateTokensCss();
    expect(css).toContain(':root {');
    expect(css).toContain('.dark {');
    expect(css).toContain('@theme inline {');
    for (const name of [
      'background',
      'foreground',
      'primary',
      'primary-foreground',
      'muted',
      'border',
      'ring',
    ]) {
      expect(css).toContain(`--${name}: `);
      expect(css).toContain(`--color-${name}: var(--${name});`);
    }
    expect(css).toContain('--radius: 0.625rem;');
    expect(css).toContain("--font-sans: 'Inter Variable'");
  });

  it('nativewind expõe preset, themes e colors', () => {
    const { esm, cjs, css } = generateNativewind();
    expect(esm).toContain('export const preset');
    expect(cjs).toContain('module.exports = tokens.preset');
    expect(css).toContain('.dark:root {');
  });

  it('keycloak.css sobrescreve variáveis do PatternFly 5', () => {
    const css = generateKeycloakCss();
    expect(css).toContain(`--pf-v5-global--primary-color--100: ${themes.light.primary};`);
    expect(css).toContain('--ds-primary:');
  });
});
