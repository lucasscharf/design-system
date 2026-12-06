/**
 * Marca de um produto: o que pode variar entre produtos que usam o mesmo design system.
 * Tipografia, raios, espaçamentos e componentes são iguais para todos; a marca muda só o
 * esquema de cores (aqui) e o logo (componente `BrandLogo` dos pacotes de UI).
 */
import {
  contrastPairs,
  contrastRatio,
  createThemes,
  palette as defaultPalette,
  semanticColorNames,
  type Palette,
  type SemanticColorName,
  type ThemeColors,
  type ThemeName,
} from './tokens.js';

export type BrandInput = {
  /** Identificador em kebab-case (`condominio`, `estudantil`). Vai para os comentários gerados. */
  name: string;
  /** Grupos da paleta que a marca troca. O que não vier usa a paleta padrão. */
  palette?: Partial<Palette>;
  /** Ajuste pontual de papéis semânticos, por tema, aplicado depois da paleta. */
  overrides?: Partial<Record<ThemeName, Partial<ThemeColors>>>;
};

export type Brand = {
  name: string;
  palette: Palette;
  themes: Record<ThemeName, ThemeColors>;
};

export type ContrastFailure = {
  theme: ThemeName;
  foreground: SemanticColorName;
  background: SemanticColorName;
  ratio: number;
  min: number;
};

const HEX = /^#[0-9a-f]{6}$/i;
const BRAND_NAME = /^[a-z][a-z0-9-]*$/;
const themeNames: readonly ThemeName[] = ['light', 'dark'];

/** Pares de `contrastPairs` que não atingem o mínimo WCAG 2.1 AA nos temas dados. */
export function checkContrast(themes: Record<ThemeName, ThemeColors>): ContrastFailure[] {
  return themeNames.flatMap((theme) =>
    contrastPairs.flatMap(({ foreground, background, min }) => {
      const ratio = contrastRatio(themes[theme][foreground], themes[theme][background]);
      return ratio >= min ? [] : [{ theme, foreground, background, ratio, min }];
    }),
  );
}

function invalidColors(themes: Record<ThemeName, ThemeColors>): string[] {
  return themeNames.flatMap((theme) =>
    semanticColorNames
      .filter((name) => !HEX.test(themes[theme][name] ?? ''))
      .map((name) => `${theme}.${name}: "${String(themes[theme][name])}"`),
  );
}

/**
 * Cria a marca de um produto. Lança erro se alguma cor não for `#rrggbb` ou se algum par de
 * `contrastPairs` ficar abaixo do mínimo: uma marca não pode piorar a acessibilidade.
 */
export function defineBrand(input: BrandInput): Brand {
  if (!BRAND_NAME.test(input.name)) {
    throw new Error(`Nome de marca inválido: "${input.name}". Use kebab-case, como "estudantil".`);
  }

  const palette: Palette = { ...defaultPalette, ...input.palette };
  const base = createThemes(palette);
  const themes: Record<ThemeName, ThemeColors> = {
    light: { ...base.light, ...input.overrides?.light },
    dark: { ...base.dark, ...input.overrides?.dark },
  };

  const invalid = invalidColors(themes);
  if (invalid.length > 0) {
    throw new Error(
      `Marca "${input.name}": cores precisam estar no formato #rrggbb.\n  ${invalid.join('\n  ')}`,
    );
  }

  const failures = checkContrast(themes);
  if (failures.length > 0) {
    const lines = failures.map(
      (f) =>
        `${f.theme}: ${f.foreground} sobre ${f.background} tem ${f.ratio.toFixed(2)}:1 (mínimo ${f.min}:1)`,
    );
    throw new Error(
      `Marca "${input.name}": contraste abaixo do WCAG 2.1 AA.\n  ${lines.join('\n  ')}`,
    );
  }

  return { name: input.name, palette, themes };
}

/** Marca padrão: a paleta azul petróleo, sem ajustes. */
export const defaultBrand: Brand = defineBrand({ name: 'default' });
