# 03: testes

## Portão de entrega

```sh
make verify
```

Roda, nesta ordem: formatação (Prettier), lint (ESLint), typecheck e testes dos três pacotes. Precisa estar verde antes de entregar. O CI roda o mesmo comando em todo push e pull request.

## Por pacote

| Pacote          | Ferramenta                       | O que cobre                                                          |
| --------------- | -------------------------------- | -------------------------------------------------------------------- |
| `design-tokens` | Vitest                           | Contraste WCAG AA dos dois temas, marca por produto, geradores e CLI |
| `ui`            | Vitest, Testing Library, jsdom   | Comportamento e acessibilidade dos componentes                       |
| `ui-native`     | Jest, jest-expo, Testing Library | Renderização e papéis de acessibilidade dos componentes              |

```sh
pnpm --filter @aleatoriosolucoes/ui test
pnpm --filter @aleatoriosolucoes/ui exec vitest run src/components/brand-logo.test.tsx
```

## Teste de integração com um produto

Os testes daqui não provam que um bundler de produto aceita os pacotes. Antes de uma versão que mude empacotamento, exports ou dependências, siga "Experimentar num produto antes de publicar" no [runbook 02](02-como-rodar.md) e rode no condominio-erp:

```sh
pnpm turbo run lint typecheck test build --filter=web --filter=site --filter=mobile
```

## Cobertura e SonarQube

```sh
make coverage   # lcov em packages/<pacote>/coverage
make sonar      # cobertura e envio ao SonarQube
```

`make sonar` precisa de `SONAR_HOST_URL` e `SONAR_TOKEN` no ambiente ou em `infra/sonar/.env` (modelo em `infra/sonar/.env.example`; o arquivo fica fora do git, com permissão `0600`). O SonarQube é o compartilhado dos produtos, e o projeto lá se chama `design-system`.

No CI, a análise roda só em push na `main`: o SonarQube Community não separa branches.

## Regra

Um teste que já passava não é alterado, excluído nem desativado para o build passar. Se o teste é que está errado, explique o motivo e peça autorização antes de mexer nele.
