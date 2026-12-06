# @aleatoriosolucoes/config

Configurações de TypeScript e ESLint usadas pelos pacotes deste repositório. É um pacote interno: não é publicado no npm.

| Export                                          | Uso                                                                            |
| ----------------------------------------------- | ------------------------------------------------------------------------------ |
| `@aleatoriosolucoes/config/tsconfig/base.json`  | base estrita (`strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`)    |
| `@aleatoriosolucoes/config/tsconfig/lib.json`   | bibliotecas e scripts Node (sem DOM)                                           |
| `@aleatoriosolucoes/config/tsconfig/react.json` | React 19 com `jsx: react-jsx` e DOM                                            |
| `@aleatoriosolucoes/config/eslint`              | flat config: `base` (typescript-eslint) e `react` (base + react + react-hooks) |

O Prettier usa o `.prettierrc.json` da raiz.

O ESLint fica na linha 9 porque o `eslint-plugin-react` ainda não declara suporte ao ESLint 10.
