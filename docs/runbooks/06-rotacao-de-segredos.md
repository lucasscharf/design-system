# 06: rotação de segredos

Segredos nunca vão para o git, para logs ou para conversas. Localmente ficam em arquivos fora do git com permissão `0600`.

| Segredo          | Onde fica                                                | Para quê                               |
| ---------------- | -------------------------------------------------------- | -------------------------------------- |
| `SONAR_TOKEN`    | Secret do GitHub; opcionalmente `infra/sonar/.env` local | Enviar a análise ao SonarQube          |
| `SONAR_HOST_URL` | Secret do GitHub                                         | Endereço do SonarQube (não é sigiloso) |
| `NPM_TOKEN`      | Secret do GitHub, só enquanto existir                    | Publicar no npm sem trusted publishing |

## Trocar o `SONAR_TOKEN`

1. No SonarQube, entre como administrador: **My Account > Security**.
2. Gere um token novo do tipo **Project Analysis Token** para o projeto `design-system`.
3. No GitHub: **Settings > Secrets and variables > Actions**, edite `SONAR_TOKEN` e cole o valor novo.
4. Revogue o token antigo no SonarQube.
5. Confirme: o job **SonarQube** do próximo push na `main` precisa passar.

## Trocar ou aposentar o `NPM_TOKEN`

O caminho preferido é não ter esse segredo: com o trusted publisher cadastrado nos três pacotes, o workflow publica sem token.

Para aposentar:

1. Confira, em cada pacote no npmjs.com, se o trusted publisher está cadastrado.
2. Apague o secret `NPM_TOKEN` no GitHub.
3. Revogue o token em npmjs.com: **Access Tokens**.

Para trocar, enquanto ainda for necessário: gere um token granular com permissão de escrita só nos pacotes `@aleatoriosolucoes/*` e com validade curta, atualize o secret e revogue o anterior.

## Se um segredo vazar

Revogue primeiro, investigue depois. No npm, confira as versões publicadas recentemente (`npm view <pacote> time`); se houver uma versão que você não publicou, siga o rollback do [runbook 04](04-release-e-rollback.md).
