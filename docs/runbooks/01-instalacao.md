# 01: instalação

## Pré-requisitos

Uma das duas opções:

- **Node 24 e pnpm 12.** Com o Node instalado, `corepack enable` deixa o pnpm disponível na versão fixada em `package.json`.
- **Só Docker.** Sem `pnpm` no PATH, os alvos do `make` rodam sozinhos num container `node:24`. É o caso do servidor de demos.

Em qualquer das opções: `git` e `make`.

## Passos

```sh
git clone git@github.com:lucasscharf/design-system.git
cd design-system
make setup
make verify
```

`make setup` instala as dependências com o lockfile congelado. `make verify` confirma que a máquina está pronta: formatação, lint, typecheck e testes dos três pacotes.

Na opção com Docker, a primeira execução baixa a imagem e as dependências. O cache fica em `~/.cache/design-system` (troque com `DS_CACHE=/outro/caminho`).

## Problemas comuns

- **`ERR_PNPM_OUTDATED_LOCKFILE` no `make setup`.** Um `package.json` mudou sem o lockfile. Rode `pnpm install` (sem `--frozen-lockfile`) e commite o `pnpm-lock.yaml`.
- **`permission denied` no Docker.** O usuário não está no grupo `docker`, ou a sessão é anterior à entrada no grupo. Entre de novo na sessão ou use `sg docker -c "make verify"`.
