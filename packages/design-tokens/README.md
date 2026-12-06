# @aleatoriosolucoes/design-tokens

Fonte única dos tokens visuais do design system: cores, tipografia Inter, raios, espaçamentos, sombras e os temas claro e escuro. O pacote já traz os tokens gerados para cada plataforma e define a marca de cada produto.

```sh
pnpm add @aleatoriosolucoes/design-tokens
```

Quem usa `@aleatoriosolucoes/ui` na web não precisa instalar este pacote: ele já vem como dependência.

## O que o pacote exporta

| Import                                            | Uso                                                                                                                                           |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `@aleatoriosolucoes/design-tokens`                | API em TypeScript: `palette`, `themes`, `typography`, `radius`, `spacing`, `shadows`, `contrastRatio`, `defineBrand` e os geradores           |
| `@aleatoriosolucoes/design-tokens/css`            | `tokens.css`: variáveis do shadcn/ui em `:root` e `.dark` e o bloco `@theme inline` do Tailwind v4. Importe depois de `@import "tailwindcss"` |
| `@aleatoriosolucoes/design-tokens/nativewind`     | Preset do Tailwind v3 e temas para o NativeWind (ESM e CommonJS)                                                                              |
| `@aleatoriosolucoes/design-tokens/nativewind.css` | Variáveis em `:root` e `.dark:root` para o `global.css` do NativeWind                                                                         |
| `@aleatoriosolucoes/design-tokens/keycloak.css`   | Tema de login do Keycloak                                                                                                                     |

Classes extras do Tailwind geradas pelos tokens: `bg-success`, `bg-success-subtle`, `text-warning-subtle-foreground`, `bg-destructive-subtle`, `min-h-touch` e `size-touch` (44 px), `max-w-content`, `bg-sidebar*`.

## Paleta padrão

Primária azul petróleo (`#195a71` no claro, `#7cc6d8` no escuro), neutros ardósia, sucesso verde, alerta âmbar e crítico vermelho. Os componentes usam só os papéis semânticos (`primary`, `muted-foreground`, `success-subtle`), nunca a paleta crua.

## Marca de um produto

Todos os produtos usam os mesmos tokens. Um produto pode trocar o esquema de cores, e só ele: tipografia, raios e espaçamentos são iguais para todos. O logo fica no componente `BrandLogo` dos pacotes de UI.

Descreva a marca num JSON. `palette` troca grupos inteiros da paleta; `overrides` ajusta papéis pontuais por tema:

```json
{
  "name": "estudantil",
  "palette": {
    "primary": {
      "50": "#eef2ff",
      "100": "#e0e7ff",
      "200": "#c7d2fe",
      "300": "#a5b4fc",
      "400": "#818cf8",
      "500": "#6366f1",
      "600": "#4f46e5",
      "700": "#4338ca",
      "800": "#3730a3",
      "900": "#312e81",
      "950": "#1e1b4b"
    }
  },
  "overrides": { "light": { "ring": "#3730a3" } }
}
```

Gere os arquivos de tema:

```sh
pnpm exec aleatorio-tokens build --brand marca.json --out src/tema
```

| Arquivo gerado                           | Onde usar                                                         |
| ---------------------------------------- | ----------------------------------------------------------------- |
| `brand.css`                              | Web e site: importe depois de `@aleatoriosolucoes/ui/styles.css`  |
| `tokens.css`                             | Web sem o pacote de UI: variáveis e bloco `@theme` completos      |
| `nativewind.js`, `.cjs`, `.d.ts`, `.css` | Mobile: no lugar de `@aleatoriosolucoes/design-tokens/nativewind` |
| `keycloak.css`                           | Tema de login do Keycloak do produto                              |

A geração falha, dizendo qual par de cores não passou, se a marca ficar abaixo do contraste WCAG 2.1 AA (texto 4.5:1; borda de campo e anel de foco 3:1) ou se alguma cor não estiver no formato `#rrggbb`. Uma marca não pode piorar a acessibilidade.

Os mesmos passos existem em TypeScript, para quem prefere um script: `defineBrand(...)` e `brandFiles(brand)`.

Limite conhecido: no tema escuro, cartão, borda e campo são neutros fixos. Uma marca que troque a escala `neutral` precisa ajustar esses papéis em `overrides.dark`.

## NativeWind

O NativeWind usa Tailwind v3, então o pacote exporta um preset no formato v3 e os temas como variáveis:

```js
// tailwind.config.js do app
const { preset } = require('@aleatoriosolucoes/design-tokens/nativewind');

module.exports = {
  presets: [require('nativewind/preset'), preset],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
};
```

```css
/* global.css */
@import '@aleatoriosolucoes/design-tokens/nativewind.css';
```

`colors` traz as cores resolvidas, para APIs que não aceitam variáveis (StatusBar, tema do React Navigation). Como as cores são hexadecimais em variáveis, modificadores de opacidade (`bg-primary/50`) não funcionam no mobile.

## Keycloak

Copie `keycloak.css` para `themes/<tema>/login/resources/css/` com `theme.properties` contendo `parent=keycloak.v2` e `styles=css/keycloak.css`. O arquivo sobrescreve as variáveis do PatternFly 5, segue `prefers-color-scheme` no tema escuro e expõe os tokens como variáveis `--ds-*` para o CSS próprio do tema.

## Desenvolver

```sh
pnpm --filter @aleatoriosolucoes/design-tokens build   # tsc + arquivos da marca padrão em dist/
pnpm --filter @aleatoriosolucoes/design-tokens test    # inclui o contraste WCAG AA dos dois temas
```

Mudou uma cor? Rode os testes: `src/tokens.test.ts` confere todos os pares de `contrastPairs`.
