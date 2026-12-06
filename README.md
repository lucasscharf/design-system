# Design system

Design system único dos produtos de aleatoriosolucoes.com.br (condominio-erp, erp-estudantil, llm-plex). Todos os produtos usam os mesmos tokens e os mesmos componentes; de um produto para outro mudam só o logo e o esquema de cores.

| Pacote                                                       | Para quê                                                                                                                          | Base                                |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| [`@aleatoriosolucoes/design-tokens`](packages/design-tokens) | Cores, tipografia, raios, espaçamentos e sombras, gerados para Tailwind v4, NativeWind e Keycloak. Define a marca de cada produto | TypeScript                          |
| [`@aleatoriosolucoes/ui`](packages/ui)                       | Componentes de web e site                                                                                                         | shadcn/ui + Tailwind CSS v4         |
| [`@aleatoriosolucoes/ui-native`](packages/ui-native)         | Componentes de mobile                                                                                                             | React Native Reusables + NativeWind |

Os três pacotes são públicos no npm e andam sempre na mesma versão.

## Usar num produto

Web ou site (Vite, Astro, Next):

```sh
pnpm add @aleatoriosolucoes/ui
```

```css
/* CSS de entrada do app: já inclui o Tailwind, a fonte Inter e os tokens */
@import '@aleatoriosolucoes/ui/styles.css';
```

```tsx
import { BrandLogo, Button } from '@aleatoriosolucoes/ui';
```

Mobile (Expo):

```sh
pnpm add @aleatoriosolucoes/ui-native @aleatoriosolucoes/design-tokens
```

O README de cada pacote traz a configuração completa.

## Marca de um produto

O produto descreve a sua marca num arquivo JSON e gera os arquivos de tema com a CLI do pacote de tokens. A geração falha se alguma combinação de cores ficar abaixo do contraste WCAG 2.1 AA.

```sh
pnpm exec aleatorio-tokens build --brand marca.json --out src/tema
```

O logo é o componente `BrandLogo`, que recebe a marca (ícone ou SVG) e o nome do produto. Detalhes em [`packages/design-tokens`](packages/design-tokens#marca-de-um-produto).

## Desenvolver

```sh
make setup     # instala as dependências
make verify    # formatação, lint, typecheck e testes: precisa estar verde antes de entregar
make pack      # gera os .tgz que iriam para o npm
make help      # lista os alvos
```

Sem Node instalado, os alvos rodam sozinhos num container (só é preciso Docker).

## Documentação

- Produto: [`docs/PRD.md`](docs/PRD.md)
- Arquitetura e decisões: [`docs/architecture/`](docs/architecture/README.md)
- Operação (instalar, rodar, testar, publicar, segredos): [`docs/runbooks/`](docs/runbooks/README.md)

## Licença

[Apache-2.0](LICENSE). O código derivado de terceiros está listado em [`NOTICE`](NOTICE).
