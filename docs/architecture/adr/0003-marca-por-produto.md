# ADR-0003: marca por produto, só logo e esquema de cores

Situação: aceita (2026-12-06).

## Contexto

Os produtos devem ter a mesma aparência. O que pode mudar de um para outro é o logo principal e algo no esquema de cores.

## Decisão

- **Cores.** `defineBrand` recebe o nome do produto, grupos da paleta a trocar (`palette`) e ajustes pontuais de papéis semânticos por tema (`overrides`). Os geradores produzem, para a marca, o CSS da web, o tema do NativeWind e o tema de login do Keycloak. A CLI `aleatorio-tokens build` faz o mesmo a partir de um JSON.
- **Contraste obrigatório.** `defineBrand` recusa a marca se algum par de `contrastPairs` ficar abaixo do WCAG 2.1 AA. Não há opção para ignorar.
- **Logo.** O componente `BrandLogo` (web e mobile) recebe a marca e o nome do produto e cuida de tamanho, cantos e cor de fundo.
- **Nada mais.** Tipografia, raios, espaçamentos, sombras e componentes não variam por produto.

## Alternativas descartadas

- **Sobrescrever variáveis CSS direto no produto.** Funciona na web, mas escapa da verificação de contraste e não chega ao mobile nem ao Keycloak.
- **Um pacote de tema por produto neste repositório.** Obrigaria a publicar o design system a cada ajuste de cor de um produto.

## Consequências

- A marca de cada produto fica no repositório do produto, num JSON pequeno.
- No tema escuro, cartão, borda e campo são neutros fixos. Uma marca que troque a escala `neutral` ajusta esses papéis em `overrides.dark`.
