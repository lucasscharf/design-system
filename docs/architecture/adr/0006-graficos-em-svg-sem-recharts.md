# ADR-0006: Gráficos em SVG próprio, sem Recharts

Situação: aceita (2026-12-11), pelo orquestrador, depois da revisão independente.

## Contexto

As telas de saldo por conta e de previsto x realizado pedem gráficos de barras e de linhas simples. O padrão do shadcn/ui para gráficos é o `chart`, que embrulha o Recharts. O Recharts é uma dependência grande (traz d3 e outras), mede o contêiner em tempo de execução (`ResponsiveContainer`, que não renderiza no jsdom dos testes) e exige teste num produto antes de publicar, por mudar as dependências do pacote.

As necessidades hoje são só barras agrupadas e linhas, com 1 a 5 séries, sem animação, zoom nem dica flutuante.

## Decisão

- `BarChart` e `LineChart` são SVG próprio em `packages/ui/src/components/chart.tsx`, com `viewBox` fixo e largura de 100%. As cores são as classes `fill-chart-N` e `stroke-chart-N`, que vêm dos tokens e valem no tema escuro. Séries de linha também diferem pelo traço, para não depender só da cor.
- Acessibilidade: a imagem tem título e descrição com os valores, e os mesmos números ficam numa tabela dentro de um `details`.
- Sem dependência nova.

- Celular: o SVG tem largura mínima de 480 px dentro de um contêiner com rolagem horizontal, para os rótulos não encolherem a 6 ou 7 px em telas de 320 a 360 px. Rótulos de categoria que não cabem são truncados com reticências e o texto inteiro fica num `<title>`.
- Os valores são `number` só para exibição. Dinheiro continua string decimal na API; converta no ponto de uso e formate com `formatValue`. `NaN` e infinitos valem zero no desenho e aparecem como `—` na tabela.
- Cores: as séries usam `chart-1`, `chart-3`, `chart-2`, `chart-4`, `chart-5`, nessa ordem, porque `chart-1` e `chart-2` são do mesmo matiz e ficariam parecidos lado a lado. `chart-1` a `chart-5` entram em `contrastPairs` (3:1 contra `background` e `card`), então os testes de contraste vigiam os gráficos.

## Alternativa considerada

Recharts, com o wrapper `chart` do shadcn/ui ou direto. Rejeitado agora pelo peso da dependência, pelo `ResponsiveContainer` (não renderiza no jsdom) e por trazer recursos que ninguém pediu. Critério de revisão: se dois produtos pedirem dica flutuante, área empilhada ou outro tipo de gráfico, reabrir esta decisão e adotar o Recharts por baixo da mesma API.

## Consequências

- Nenhuma dependência nova para publicar nem para testar num produto, e os gráficos são testáveis no jsdom.
- Não há dica flutuante, zoom, legenda interativa nem gráficos de pizza ou de área. Se um produto precisar, propõe-se outra ADR que adote o Recharts (a API de `title`, `categories` e `series` pode ser mantida por cima dele).
