# ADR-0002: web compilado, mobile como fonte

Situação: aceita (2026-12-06).

## Contexto

No condominio-erp, o pacote de UI era consumido como fonte TypeScript dentro do workspace. Fora do workspace isso não se sustenta: cada bundler trata TSX em `node_modules` de um jeito, os testes dos produtos precisariam de configuração extra e o código seria verificado com o `tsconfig` de cada produto.

No mobile acontece o contrário. O NativeWind troca o runtime de JSX para tratar `className`; um componente já compilado chamaria o runtime padrão do React e perderia os estilos.

## Decisão

- `design-tokens` e `ui` são publicados compilados: ESM com tipos (`tsc`, `module: NodeNext`). Os imports internos são relativos e com extensão `.js`, para a saída valer também no Node, sem bundler.
- `ui` leva o `styles.css` para `dist/`. O `@source './'` dele faz o Tailwind do produto ler as classes no JavaScript compilado.
- Os componentes interativos de `ui` trazem `'use client'`, para o App Router do Next.
- `ui-native` é publicado como fonte TSX. O produto inclui o pacote no `content` do Tailwind e no `transformIgnorePatterns` do Jest.

## Consequências

- Web e site: nenhuma configuração de bundler no produto. Validado com Vite e Astro no condominio-erp.
- Mobile: dois ajustes no produto, documentados no README de `ui-native`. Validado com Expo (bundle Android e web) e Jest no condominio-erp.
- Um componente gerado pela CLI do shadcn precisa ter os imports ajustados antes de entrar (o lint acusa).
