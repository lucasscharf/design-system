# Design system: regras para agentes

Leia antes de qualquer tarefa:

- Produto: `docs/PRD.md`
- Arquitetura e decisões: `docs/architecture/README.md` e as ADRs em `docs/architecture/adr/`
- Operação: `docs/runbooks/`

## O que é este repositório

O design system único dos produtos (condominio-erp, erp-estudantil, llm-plex), publicado no npm como `@aleatoriosolucoes/design-tokens`, `@aleatoriosolucoes/ui` e `@aleatoriosolucoes/ui-native`. O repositório é público: nada de segredo, dado pessoal ou regra de negócio de produto aqui.

## Regras

1. Todos os produtos têm a mesma aparência. Por produto variam só o logo (`BrandLogo`) e o esquema de cores (`defineBrand`). Não crie outro ponto de variação sem ADR.
2. Nada de cor, fonte, raio ou espaçamento fora dos tokens. Componentes usam os papéis semânticos (`bg-primary`, `text-muted-foreground`), nunca a paleta crua nem hexadecimal.
3. Contraste WCAG 2.1 AA é verificado por teste. Não afrouxe `contrastPairs` nem a validação de `defineBrand` para algo passar.
4. Componente de domínio de um produto só fica no produto, e não aqui.
5. Uma mudança de empacotamento, de `exports` ou de dependências precisa ser testada num produto antes de publicar (`docs/runbooks/02-como-rodar.md`).
6. Nunca desative testes, lint ou validações para algo passar.
7. Decisão arquitetural nova exige ADR.
8. Commits pequenos, com mensagens em português.

## Convenções

| Item                                | Valor                                                                |
| ----------------------------------- | -------------------------------------------------------------------- |
| Node                                | 24, pnpm 12 (via corepack)                                           |
| Código e identificadores            | inglês                                                               |
| Textos de interface, docs e commits | português do Brasil                                                  |
| `design-tokens` e `ui`              | publicados compilados; imports internos relativos com extensão `.js` |
| `ui-native`                         | publicado como fonte TSX; imports internos relativos sem extensão    |
| Versão                              | a mesma nos três pacotes (`make version VERSION=x.y.z`)              |

## Comandos

| Comando                        | Uso                                                          |
| ------------------------------ | ------------------------------------------------------------ |
| `make setup`                   | instala as dependências                                      |
| `make verify`                  | portão de entrega: formatação, lint, typecheck e testes      |
| `make pack`                    | gera os `.tgz` que iriam para o npm, para testar num produto |
| `make coverage` / `make sonar` | cobertura e análise no SonarQube                             |
| `make version VERSION=x.y.z`   | define a versão dos três pacotes                             |

Sem Node no host, os alvos rodam num container (só é preciso Docker).
