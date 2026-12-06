# ADR-0004: versões sincronizadas e release por tag

Situação: aceita (2026-12-06).

## Contexto

São três pacotes que mudam juntos: uma cor nova nos tokens costuma vir com o componente que a usa. Quem mantém o repositório é uma pessoa, com agentes de IA.

## Decisão

- Os três pacotes têm sempre a mesma versão (`make version VERSION=x.y.z`).
- Uma tag `vX.Y.Z` dispara o workflow de release, que confere a versão, roda o `make verify` e publica os três pacotes no npm.
- A publicação usa trusted publishing do npm (OIDC do GitHub Actions), sem token salvo. Um secret `NPM_TOKEN` só é usado enquanto os pacotes não têm trusted publisher configurado.
- Enquanto a versão for `0.x`, uma mudança incompatível sobe o número do meio.

## Alternativas descartadas

- **Versões independentes com Changesets.** Mais preciso, mas acrescenta um passo a cada mudança, e os produtos teriam de acompanhar três números.

## Consequências

- Um produto atualiza os três pacotes para o mesmo número.
- Um pacote pode ganhar versão nova sem ter mudado. É o preço da simplicidade.
