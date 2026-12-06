# ADR-0001: repositório próprio e pacotes públicos no npm

Situação: aceita (2026-12-06).

## Contexto

O design system vivia em `packages/design-tokens`, `packages/ui` e `apps/mobile/components/ui` do condominio-erp (commit `c4e1b59`). O erp-estudantil e o llm-plex vão passar a usá-lo, e cada produto tem o seu monorepo.

## Decisão

O design system fica neste repositório, público no GitHub, e é publicado no npm público no escopo `@aleatoriosolucoes`, sob a licença Apache-2.0. Os produtos instalam os pacotes por versão.

O histórico do condominio-erp não foi trazido: ele carrega mensagens de commit e contexto do produto, que não pertencem a um repositório público.

## Alternativas descartadas

- **Submódulo git em cada produto.** Dispensa registro, mas complica o checkout no CI e é fácil commitar o ponteiro errado.
- **Copiar os componentes com a CLI do shadcn em cada produto.** É o modelo original do shadcn, mas as cópias divergem e deixa de haver um design system único.
- **GitHub Packages privado.** Toda instalação exigiria token, inclusive no CI e nos builds em container do servidor de demos. O design system não tem nada sigiloso.

## Consequências

- Instalar não exige token nem configuração de registro.
- Mudar um componente passa a ser publicar uma versão e atualizar a dependência no produto.
- O código é público: nada de segredo, dado pessoal ou regra de negócio de produto neste repositório.
