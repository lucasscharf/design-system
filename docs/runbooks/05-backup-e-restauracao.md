# 05: backup e restauração

O design system não tem banco de dados nem arquivos de usuário. O que existe:

| O quê              | Onde vive                                    | Cópia                                                                      |
| ------------------ | -------------------------------------------- | -------------------------------------------------------------------------- |
| Código e histórico | GitHub (`lucasscharf/design-system`)         | Todo clone é uma cópia completa                                            |
| Versões publicadas | npm (`@aleatoriosolucoes/*`)                 | Imutáveis no registro; também ficam no cache e no lockfile dos produtos    |
| Configuração do CI | No próprio repositório (`.github/workflows`) | Junto com o código                                                         |
| Segredos do CI     | Secrets do GitHub                            | Não têm cópia: são recriados (ver [runbook 06](06-rotacao-de-segredos.md)) |
| Trusted publisher  | Settings de cada pacote no npmjs.com         | Recadastrado à mão (ver [runbook 04](04-release-e-rollback.md))            |

## Restaurar o repositório

Se o repositório do GitHub for perdido, crie um novo com o mesmo nome e envie um clone local:

```sh
git remote set-url origin git@github.com:lucasscharf/design-system.git
git push origin main --tags
```

Depois recrie os secrets e confira o trusted publisher dos pacotes.

## Restaurar um pacote

Uma versão publicada não se perde enquanto o npm existir. Para reconstruir os arquivos de uma versão a partir do código:

```sh
git checkout v0.1.0
make setup
make pack
```
