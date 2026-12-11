# @aleatoriosolucoes/ui

Componentes de web e site do design system: shadcn/ui (estilo new-york, Radix pelo pacote `radix-ui`) com Tailwind CSS v4. Cores, raios e fontes vêm de `@aleatoriosolucoes/design-tokens`.

```sh
pnpm add @aleatoriosolucoes/ui
```

O app precisa de `react` e `react-dom` 19 e de `tailwindcss` 4.1 ou mais novo, com o plugin do Tailwind do seu bundler (`@tailwindcss/vite` ou `@tailwindcss/postcss`).

## Usar

```css
/* CSS de entrada do app: já inclui tailwindcss, tw-animate-css, a fonte Inter e os tokens */
@import '@aleatoriosolucoes/ui/styles.css';
```

```tsx
import { Button, MoneyInput, PageHeader, toast } from '@aleatoriosolucoes/ui';
// ou por componente:
import { Button } from '@aleatoriosolucoes/ui/components/button';
```

O pacote é publicado compilado (ESM e tipos): o bundler do app não precisa transpilar nada. O `styles.css` já diz ao Tailwind para ler as classes usadas pelos componentes; o app não precisa de `@source`. O uso está validado em Vite e Astro. Para o App Router do Next, os componentes interativos trazem `'use client'`.

Não defina cores no CSS do app. Para um esquema de cores próprio, gere o `brand.css` do produto com a CLI de tokens e importe-o depois do `styles.css`:

```css
@import '@aleatoriosolucoes/ui/styles.css';
@import './tema/brand.css';
```

## Logo do produto

```tsx
import { BrandLogo } from '@aleatoriosolucoes/ui';
import { Building2Icon } from 'lucide-react';

<BrandLogo mark={<Building2Icon />} name="Condomínio ERP" />;
```

`mark` aceita um ícone do Lucide ou um SVG próprio. `size="lg"` serve para telas de entrada; `markOnly` mostra só a marca e mantém o nome para leitores de tela.

## Componentes

shadcn/ui: `button`, `input`, `label`, `card`, `badge`, `dialog`, `select`, `table`, `separator`, `skeleton`, `sonner` (`Toaster` e `toast`), `dropdown-menu`, `sheet`, `textarea`, `tabs`, `breadcrumb`, `pagination`, `popover`, `radio-group`, `switch`, `tooltip`, `avatar`, `progress`, `toggle-group`. Toda alteração local está descrita no comentário do topo do arquivo (área de toque de 44 px, textos em português, variantes com tokens, `sonner` sem `next-themes`).

Próprios do design system:

| Componente                  | Uso                                                                                                                                                                                                                                                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BrandLogo`                 | Logo principal do produto: marca e nome                                                                                                                                                                                                                                                                                                   |
| `MoneyInput`                | Campo em BRL. `value`/`onValueChange` com string decimal (`"1234.56"`); dígitos preenchem os centavos; `name` gera `<input type="hidden">` com o decimal                                                                                                                                                                                  |
| `MoneyText`                 | Exibe string decimal como `R$ 1.234,56` sem passar por `number`; `colorize` pinta entradas e saídas                                                                                                                                                                                                                                       |
| `PageHeader`                | Título, descrição e ação principal da página                                                                                                                                                                                                                                                                                              |
| `SituationBadge`            | Selo de situação (`tone`: `success`, `warning`, `danger`, `muted`, `info`) com ícone                                                                                                                                                                                                                                                      |
| `CompetencePicker`          | Escolha da competência `YYYY-MM` com setas mês anterior e próximo (`min`/`max` opcionais)                                                                                                                                                                                                                                                 |
| `MonthCalendar`             | Calendário de um mês para escolher um dia; dias indisponíveis desabilitados com motivo anunciado                                                                                                                                                                                                                                          |
| `DataTable`                 | Tabela no computador, cartões "rótulo: valor" no celular, num único DOM com papéis ARIA de tabela                                                                                                                                                                                                                                         |
| `Field`                     | Rótulo, dica e erro ligados ao campo filho (`id`, `aria-invalid`, `aria-describedby`)                                                                                                                                                                                                                                                     |
| `NativeSelect`              | `<select>` nativo com o visual do `Input` (abre o seletor do sistema no celular)                                                                                                                                                                                                                                                          |
| `Checkbox`                  | Caixa de seleção nativa com rótulo, descrição e área de toque de 44 px                                                                                                                                                                                                                                                                    |
| `FileInput`                 | Escolha de arquivo com botão grande e nome do arquivo; aceita `accept` e `capture`                                                                                                                                                                                                                                                        |
| `CopyField`                 | Texto somente leitura com botão "Copiar"                                                                                                                                                                                                                                                                                                  |
| `ConfirmDialog`             | Confirmação de ação importante, com campos extras opcionais e estado de espera                                                                                                                                                                                                                                                            |
| `Alert`                     | Mensagem em destaque (`info`, `success`, `warning`, `danger`) com ícone                                                                                                                                                                                                                                                                   |
| `EmptyState`                | Estado vazio com ícone, explicação e próxima ação                                                                                                                                                                                                                                                                                         |
| `StatCard`                  | Número em destaque do painel                                                                                                                                                                                                                                                                                                              |
| `Combobox`                  | Seleção única com busca (WAI-ARIA combobox). `options`, `value`/`onValueChange`; busca no servidor com `onSearchChange` e `loading`; estados vazio e carregando                                                                                                                                                                           |
| `Stepper`                   | Passos horizontais (`steps`, `currentStep`) em lista ordenada, com `aria-current="step"` e estado dito em texto                                                                                                                                                                                                                           |
| `Spinner`                   | Indicador de carregamento com `role="status"` e texto para leitor de tela (`label`)                                                                                                                                                                                                                                                       |
| `InputGroup`                | Campo com adornos antes ou depois (`InputGroupAddon`, `InputGroupText`, `InputGroupButton`), como o prefixo "R$"                                                                                                                                                                                                                          |
| `SwitchField`               | `Switch` com rótulo clicável (ou `ariaLabel` numa linha de tabela)                                                                                                                                                                                                                                                                        |
| `FormDialog`                | Janela de formulário com título, tamanho (`md`, `lg`, `xl`) e `onClose`; clicar fora não fecha                                                                                                                                                                                                                                            |
| `SegmentedControl`          | Escolha de uma opção entre poucas, em segmentos (`options`, `value`/`onValueChange`, `ariaLabel`); é um `radiogroup` com setas                                                                                                                                                                                                            |
| `CountBadge`                | Selo numérico (`count`, `max`, `unit`/`unitPlural`) com rótulo falado ("3 pendências"); some com zero                                                                                                                                                                                                                                     |
| `TabNav`                    | Abas que navegam entre telas (`TabNavItem` com `active`, `asChild` para o link do roteador); `aria-current="page"`. Para painéis na mesma tela, use `Tabs`                                                                                                                                                                                |
| `DateRangePicker`           | Período `{ from, to }` (`YYYY-MM-DD`) com dois seletores de data nativos, limites `min`/`max` e aviso de período invertido                                                                                                                                                                                                                |
| `DataTable` com `selection` | Caixa por linha e "escolher todas" no cabeçalho (estado indeterminado). `selection={{ selectedKeys, onSelectionChange, rowLabel, maxSelected?, isRowDisabled? }}`; com `maxSelected` (lote de 50), as demais caixas ficam desabilitadas ao atingir o limite                                                                               |
| `ReasonDialog`              | `ConfirmDialog` com motivo obrigatório: `minLength` (3), `maxLength` (500), contador e `error` do servidor; `onConfirm(reason)` recebe o texto aparado; o campo volta vazio ao reabrir                                                                                                                                                    |
| `DescriptionList`           | `dl` de rótulo e valor (`items: { label, value, masked?, hidden? }`); valor vazio vira `—` e valor mascarado é dito como "parcialmente oculto"                                                                                                                                                                                            |
| `MoneyGrid`                 | Grade editável de dinheiro: `columns`, `rows` (`values` decimais), `onCellChange(rowId, columnIndex, value)`; cabeçalho e primeira coluna fixos, rolagem, totais por linha e coluna, setas e Enter entre células, `readOnly`                                                                                                              |
| `BarChart`, `LineChart`     | Gráficos em SVG (`title`, `categories`, `series: { id, label, values }[]`, até 5 séries nas cores `chart-1` a `chart-5`); imagem com resumo falado e tabela dos dados em "Ver os dados em tabela". `values` são `number` só para exibição (dinheiro segue string decimal na API); rola na horizontal no celular. Sem biblioteca: ADR-0006 |

Utilitários de dinheiro em `@aleatoriosolucoes/ui/lib/money` (`formatBRL`, `decimalToCents`, `centsToDecimal`) e de datas em `@aleatoriosolucoes/ui/lib/date` (`formatDate` em `dd/MM/yyyy` no fuso de São Paulo, `formatDateTime`, `formatCompetence`, `currentCompetence`, `addMonths`, `addDays`).

Componente que só faz sentido para um produto (o selo de situação de uma cobrança, por exemplo) fica no produto, e não aqui.

## Adicionar um componente do shadcn/ui

```sh
cd packages/ui && pnpm dlx shadcn@4.23.1 add <componente>
```

Depois de gerar:

1. Troque os imports pelo nome do pacote (`@aleatoriosolucoes/ui/lib/utils`) por imports relativos com extensão `.js` (`../lib/utils.js`). O lint acusa os que sobrarem.
2. Ponha `'use client';` no topo se o componente usa hooks, eventos ou primitivos interativos do Radix.
3. Revise as cores: nada de cores fora dos tokens.
4. Exporte o componente em `src/index.ts` e escreva o teste.

## Desenvolver

```sh
pnpm --filter @aleatoriosolucoes/ui test    # Vitest + Testing Library + jsdom
pnpm --filter @aleatoriosolucoes/ui build   # tsc para dist/ e cópia do styles.css
```
