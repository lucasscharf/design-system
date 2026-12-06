import { describe, expect, it } from 'vitest';

import { checkContrast, defaultBrand, defineBrand } from './brand.js';
import {
  generateBrandCss,
  generateKeycloakCss,
  generateNativewind,
  generateTokensCss,
} from './generate.js';
import { palette, themes, type ColorScale } from './tokens.js';

const indigo: ColorScale = {
  50: '#eef2ff',
  100: '#e0e7ff',
  200: '#c7d2fe',
  300: '#a5b4fc',
  400: '#818cf8',
  500: '#6366f1',
  600: '#4f46e5',
  700: '#4338ca',
  800: '#3730a3',
  900: '#312e81',
  950: '#1e1b4b',
};

describe('defineBrand', () => {
  it('a marca padrão é a paleta do pacote e passa no contraste', () => {
    expect(defaultBrand.themes).toEqual(themes);
    expect(checkContrast(defaultBrand.themes)).toEqual([]);
  });

  it('troca a cor primária e mantém o resto da paleta', () => {
    const brand = defineBrand({ name: 'estudantil', palette: { primary: indigo } });

    expect(brand.themes.light.primary).toBe(indigo[700]);
    expect(brand.themes.dark.primary).toBe(indigo[300]);
    expect(brand.themes.light.destructive).toBe(themes.light.destructive);
    expect(brand.palette.neutral).toBe(palette.neutral);
  });

  it('aplica ajustes pontuais por tema depois da paleta', () => {
    const brand = defineBrand({
      name: 'plex',
      palette: { primary: indigo },
      overrides: { light: { ring: indigo[800] } },
    });

    expect(brand.themes.light.ring).toBe(indigo[800]);
    expect(brand.themes.dark.ring).toBe(indigo[400]);
  });

  it('recusa uma marca que piora o contraste e diz qual par falhou', () => {
    const pale = { ...indigo, 700: '#c7d2fe' };

    expect(() => defineBrand({ name: 'clara', palette: { primary: pale } })).toThrow(
      /light: primary-foreground sobre primary tem .*mínimo 4\.5:1/,
    );
  });

  it('recusa cor fora do formato #rrggbb', () => {
    expect(() => defineBrand({ name: 'x', overrides: { light: { primary: 'blue' } } })).toThrow(
      /light\.primary: "blue"/,
    );
  });

  it('recusa escala incompleta', () => {
    const incomplete = { 700: '#4338ca' } as unknown as ColorScale;

    expect(() => defineBrand({ name: 'x', palette: { primary: incomplete } })).toThrow(/#rrggbb/);
  });

  it('recusa nome fora do kebab-case', () => {
    expect(() => defineBrand({ name: 'Minha Marca' })).toThrow(/Nome de marca inválido/);
  });
});

describe('geradores com marca', () => {
  const brand = defineBrand({ name: 'estudantil', palette: { primary: indigo } });

  it('brand.css traz só as variáveis de cor, sem o bloco @theme', () => {
    const css = generateBrandCss(brand);

    expect(css).toContain('marca "estudantil"');
    expect(css).toContain(`--primary: ${indigo[700]};`);
    expect(css).toContain('.dark {');
    expect(css).not.toContain('@theme');
  });

  it('tokens.css, nativewind e keycloak usam as cores da marca', () => {
    expect(generateTokensCss(brand)).toContain(`--primary: ${indigo[700]};`);
    expect(generateNativewind(brand).esm).toContain(`"--primary": "${indigo[700]}"`);
    expect(generateKeycloakCss(brand)).toContain(
      `--pf-v5-global--primary-color--100: ${indigo[700]};`,
    );
  });

  it('a marca padrão não aparece no cabeçalho dos arquivos', () => {
    expect(generateTokensCss()).not.toContain('marca "');
  });
});
