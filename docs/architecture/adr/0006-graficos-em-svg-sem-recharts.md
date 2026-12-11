# ADR-0006: Gráficos em SVG próprio, sem Recharts

Situação: proposta (2026-12-11), aguarda aprovação do orquestrador ou do dono.

## Contexto

As telas de saldo por conta e de previsto x realizado pedem gráficos de barras e de linhas simples. O padrão do shadcn/ui para gráficos é o `chart`, que embrulha o Recharts. O Recharts é uma dependência grande (traz d3 e outras), mede o contêiner em tempo de execução (`ResponsiveContainer`, que não renderiza no jsdom dos testes) e exige teste num produto antes de publicar, por mudar as dependências do pacote.

As necessidades hoje são só barras agrupadas e linhas, com 1 a 5 séries, sem animação, zoom nem dica flutuante.

## Decisão

- `BarChart` e `LineChart` são SVG próprio em `packages/ui/src/components/chart.tsx`, com `viewBox` fixo e largura de 100%. As cores são as classes `fill-chart-N` e `stroke-chart-N`, que vêm dos tokens e valem no tema escuro. Séries de linha também diferem pelo traço, para não depender só da cor.
- Acessibilidade: a imagem tem título e descrição com os valores, e os mesmos números ficam numa tabela dentro de um `details`.
- Sem dependência nova.

## Consequências

- Nenhuma dependência nova para publicar nem para testar num produto, e os gráficos são testáveis no jsdom.
- Não há dica flutuante, zoom, legenda interativa nem gráficos de pizza ou de área. Se um produto precisar, propõe-se outra ADR que adote o Recharts (a API de `title`, `categories` e `series` pode ser mantida por cima dele).
