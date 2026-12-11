// Gráficos simples de barras e de linhas, em SVG, com as cores `chart-1` a `chart-5` dos tokens (claro
// e escuro). Sem biblioteca de gráficos: ver ADR-0006. Acessíveis: o gráfico é uma imagem com
// resumo falado e os mesmos números ficam numa tabela, dentro de um "Ver os dados".
import * as React from 'react';

import { cn } from '../lib/utils.js';

export type ChartSeries = {
  id: string;
  label: string;
  /** Um valor por categoria, na mesma ordem de `categories`. */
  values: ReadonlyArray<number>;
};

export type ChartProps = {
  /** Título do gráfico (legenda da figura e nome da imagem). */
  title: string;
  /** Resumo para leitores de tela, por exemplo "Saldo por conta em dezembro". Opcional. */
  description?: string;
  /** Rótulos do eixo horizontal. */
  categories: ReadonlyArray<string>;
  /** Até 5 séries (uma por token `chart-N`). */
  series: ReadonlyArray<ChartSeries>;
  /** Formata um valor para a tabela e o resumo. Padrão: número em pt-BR. */
  formatValue?: (value: number) => string;
  /** Formata os rótulos do eixo vertical. Padrão: número compacto em pt-BR. */
  formatTick?: (value: number) => string;
  /** Texto do botão que abre a tabela de dados. */
  tableLabel?: string;
  /** Rótulo da primeira coluna da tabela. */
  categoryLabel?: string;
  className?: string;
};

const WIDTH = 640;
const HEIGHT = 280;
const MARGIN = { top: 12, right: 12, bottom: 32, left: 56 };
const PLOT_W = WIDTH - MARGIN.left - MARGIN.right;
const PLOT_H = HEIGHT - MARGIN.top - MARGIN.bottom;

// Classes literais para o Tailwind enxergá-las. A ordem é chart-1, 3, 2, 4, 5: chart-1 e chart-2 são
// do mesmo matiz (claro e escuro), então não ficam lado a lado nas barras. Os tokens `chart-N`
// têm contraste mínimo de 3:1 contra `background` e `card` (vigiado em `contrastPairs`).
const FILL = ['fill-chart-1', 'fill-chart-3', 'fill-chart-2', 'fill-chart-4', 'fill-chart-5'];
const STROKE = [
  'stroke-chart-1',
  'stroke-chart-3',
  'stroke-chart-2',
  'stroke-chart-4',
  'stroke-chart-5',
];
const SWATCH = ['bg-chart-1', 'bg-chart-3', 'bg-chart-2', 'bg-chart-4', 'bg-chart-5'];

/** `NaN` e infinitos não têm posição no gráfico: valem zero no desenho e `—` na tabela. */
const finite = (value: number | undefined) => (Number.isFinite(value) ? (value as number) : 0);
const MISSING = '—';
// Largura aproximada de um caractere do rótulo, em unidades do viewBox (`text-xs`).
const CHAR_WIDTH = 6.5;

function truncate(label: string, slot: number) {
  const max = Math.max(Math.floor(slot / CHAR_WIDTH), 1);
  return label.length > max ? `${label.slice(0, Math.max(max - 1, 1))}…` : label;
}
// Padrões de traço para distinguir as linhas sem depender só da cor.
const DASH = [undefined, '6 4', '2 3', '10 3 2 3', '1 4'];

const defaultFormat = (value: number) => value.toLocaleString('pt-BR');
const defaultTick = (value: number) =>
  value.toLocaleString('pt-BR', { notation: 'compact', maximumFractionDigits: 1 });

/** Escala com limites "redondos" que sempre inclui o zero. */
function niceScale(minValue: number, maxValue: number, ticks = 4) {
  const low = Math.min(0, minValue);
  const high = Math.max(0, maxValue);
  if (low === high) return { min: 0, max: 1, ticks: [0, 1] };
  const rough = (high - low) / ticks;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const step = ([1, 2, 5, 10].find((m) => m * magnitude >= rough) ?? 10) * magnitude;
  const min = Math.floor(low / step) * step;
  const max = Math.ceil(high / step) * step;
  const values: number[] = [];
  for (let value = min; value <= max + step / 2; value += step)
    values.push(Number(value.toFixed(10)));
  return { min, max, ticks: values };
}

function useChartModel(props: ChartProps) {
  const { categories, series, formatValue = defaultFormat, formatTick = defaultTick } = props;
  const shown = series.slice(0, 5);
  const all = shown.flatMap((s) => s.values.map(finite));
  const scale = niceScale(Math.min(0, ...all), Math.max(0, ...all));
  const y = (value: number) =>
    MARGIN.top + PLOT_H - ((value - scale.min) / (scale.max - scale.min)) * PLOT_H;
  const show = (value: number | undefined) =>
    Number.isFinite(value) ? formatValue(value as number) : MISSING;
  const summary = shown
    .map((s) => `${s.label}: ${categories.map((c, i) => `${c} ${show(s.values[i])}`).join('; ')}`)
    .join('. ');
  return { shown, scale, y, show, formatTick, summary };
}

function Frame({
  props,
  model,
  children,
}: {
  props: ChartProps;
  model: ReturnType<typeof useChartModel>;
  children: React.ReactNode;
}) {
  const {
    title,
    description,
    categories,
    tableLabel = 'Ver os dados em tabela',
    className,
  } = props;
  const { categoryLabel = 'Categoria' } = props;
  const { shown, scale, y, show, formatTick, summary } = model;
  const id = React.useId();
  return (
    <figure data-slot="chart" className={cn('flex flex-col gap-3', className)}>
      <figcaption className="text-sm font-medium">{title}</figcaption>
      <div className="overflow-x-auto">
        <svg
          role="img"
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-desc`}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-auto w-full min-w-[480px]"
        >
          <title id={`${id}-title`}>{title}</title>
          <desc id={`${id}-desc`}>{description ? `${description}. ${summary}` : summary}</desc>
          {scale.ticks.map((tick) => (
            <g key={tick}>
              <line
                x1={MARGIN.left}
                x2={WIDTH - MARGIN.right}
                y1={y(tick)}
                y2={y(tick)}
                className={tick === 0 ? 'stroke-foreground' : 'stroke-border'}
                strokeWidth={1}
              />
              <text
                x={MARGIN.left - 8}
                y={y(tick)}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-muted-foreground text-xs"
              >
                {formatTick(tick)}
              </text>
            </g>
          ))}
          {categories.map((category, index) => (
            <text
              key={`${category}-${index}`}
              x={MARGIN.left + (PLOT_W / categories.length) * (index + 0.5)}
              y={HEIGHT - 10}
              textAnchor="middle"
              className="fill-muted-foreground text-xs"
            >
              <title>{category}</title>
              {truncate(category, PLOT_W / categories.length)}
            </text>
          ))}
          {children}
        </svg>
      </div>
      {shown.length > 1 ? (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {shown.map((s, index) => (
            <li key={s.id} className="flex items-center gap-2">
              <span className={cn('size-3 rounded-sm', SWATCH[index])} aria-hidden="true" />
              {s.label}
            </li>
          ))}
        </ul>
      ) : null}
      <details className="text-sm">
        <summary className="min-h-touch flex cursor-pointer items-center underline-offset-4 hover:underline">
          {tableLabel}
        </summary>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-border border-b">
                <th scope="col" className="text-muted-foreground px-3 py-2 text-left font-medium">
                  {categoryLabel}
                </th>
                {shown.map((s) => (
                  <th
                    key={s.id}
                    scope="col"
                    className="text-muted-foreground px-3 py-2 text-right font-medium"
                  >
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories.map((category, index) => (
                <tr key={`${category}-${index}`} className="border-border border-b">
                  <th scope="row" className="px-3 py-2 text-left font-normal">
                    {category}
                  </th>
                  {shown.map((s) => (
                    <td key={s.id} className="px-3 py-2 text-right tabular-nums">
                      {show(s.values[index])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/** Barras agrupadas por categoria (saldo por conta, previsto x realizado). */
function BarChart(props: ChartProps) {
  const model = useChartModel(props);
  const { shown, y } = model;
  const slot = PLOT_W / Math.max(props.categories.length, 1);
  const groupWidth = slot * 0.7;
  const barWidth = groupWidth / Math.max(shown.length, 1);
  return (
    <Frame props={props} model={model}>
      {shown.map((s, seriesIndex) =>
        props.categories.map((category, index) => {
          const value = finite(s.values[index]);
          const top = Math.min(y(value), y(0));
          return (
            <rect
              key={`${s.id}-${category}-${index}`}
              x={MARGIN.left + slot * index + (slot - groupWidth) / 2 + barWidth * seriesIndex}
              y={top}
              width={Math.max(barWidth - 2, 1)}
              height={Math.abs(y(value) - y(0))}
              rx={2}
              className={FILL[seriesIndex]}
            />
          );
        }),
      )}
    </Frame>
  );
}

/** Linhas por categoria (evolução ao longo dos meses). */
function LineChart(props: ChartProps) {
  const model = useChartModel(props);
  const { shown, y } = model;
  const slot = PLOT_W / Math.max(props.categories.length, 1);
  const x = (index: number) => MARGIN.left + slot * (index + 0.5);
  return (
    <Frame props={props} model={model}>
      {shown.map((s, seriesIndex) => (
        <g key={s.id}>
          <polyline
            fill="none"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeDasharray={DASH[seriesIndex]}
            className={STROKE[seriesIndex]}
            points={props.categories.map((_, i) => `${x(i)},${y(finite(s.values[i]))}`).join(' ')}
          />
          {props.categories.map((category, i) => (
            <circle
              key={`${category}-${i}`}
              cx={x(i)}
              cy={y(finite(s.values[i]))}
              r={3.5}
              className={FILL[seriesIndex]}
            />
          ))}
        </g>
      ))}
    </Frame>
  );
}

export { BarChart, LineChart };
