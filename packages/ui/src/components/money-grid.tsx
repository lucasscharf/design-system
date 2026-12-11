'use client';

// Grade editável de dinheiro (orçamento): linhas por conta, uma coluna por período, totais por
// linha e por coluna. Cabeçalho e primeira coluna ficam fixos na rolagem. Teclado: setas e Enter
// andam entre as células (o campo de dinheiro só aceita dígitos, então as setas não têm outro uso).
import * as React from 'react';

import { MoneyInput } from './money-input.js';
import { MoneyText } from './money-text.js';
import { centsToDecimal, decimalToCents } from '../lib/money.js';
import { cn } from '../lib/utils.js';

export type MoneyGridColumn = {
  id: string;
  label: React.ReactNode;
  /** Texto menor sob o rótulo (o ano, por exemplo). */
  sublabel?: React.ReactNode;
  /** Nome falado do período, usado no rótulo de cada célula. Padrão: `label` se for texto. */
  accessibleLabel?: string;
};

export type MoneyGridRow = {
  id: string;
  label: React.ReactNode;
  /** Nome falado da linha, usado no rótulo de cada célula. Padrão: `label` se for texto. */
  accessibleLabel?: string;
  /** Um valor decimal (`"1234.56"` ou `""`) por coluna, na mesma ordem de `columns`. */
  values: ReadonlyArray<string>;
  readOnly?: boolean;
};

export type MoneyGridProps = {
  /** Nome da grade para leitores de tela. */
  caption: string;
  columns: ReadonlyArray<MoneyGridColumn>;
  rows: ReadonlyArray<MoneyGridRow>;
  onCellChange: (rowId: string, columnIndex: number, value: string) => void;
  /** Mostra os valores como texto, sem campos. */
  readOnly?: boolean;
  /** Título da primeira coluna. */
  rowHeader?: string;
  rowTotalLabel?: string;
  columnTotalLabel?: string;
  /** Esconde a coluna de total por linha. */
  hideRowTotals?: boolean;
  /** Esconde a linha de total por coluna. */
  hideColumnTotals?: boolean;
  className?: string;
};

function sum(values: ReadonlyArray<string>): bigint {
  return values.reduce((total, value) => total + (decimalToCents(value) ?? 0n), 0n);
}

function textOf(node: React.ReactNode, fallback: string): string {
  return typeof node === 'string' || typeof node === 'number' ? String(node) : fallback;
}

const FIXED_HEAD = 'bg-muted sticky top-0 z-10';
const FIXED_FIRST = 'sticky left-0 z-10';

function MoneyGrid({
  caption,
  columns,
  rows,
  onCellChange,
  readOnly = false,
  rowHeader = 'Conta',
  rowTotalLabel = 'Total',
  columnTotalLabel = 'Total',
  hideRowTotals = false,
  hideColumnTotals = false,
  className,
}: MoneyGridProps) {
  const container = React.useRef<HTMLDivElement>(null);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    const row = target.dataset.gridRow;
    const column = target.dataset.gridColumn;
    if (row === undefined || column === undefined) return;
    const move: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      Enter: [event.shiftKey ? -1 : 1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const delta = move[event.key];
    if (!delta) return;
    // Enter nunca envia o formulário em volta, mesmo sem célula vizinha. Células somente leitura
    // não têm `data-grid-*`; a busca segue na mesma direção até achar uma editável.
    if (event.key === 'Enter') event.preventDefault();
    let rowIndex = Number(row) + delta[0];
    let columnIndex = Number(column) + delta[1];
    const rowCount = rows.length;
    const columnCount = columns.length;
    while (rowIndex >= 0 && rowIndex < rowCount && columnIndex >= 0 && columnIndex < columnCount) {
      const next = container.current?.querySelector<HTMLElement>(
        `[data-grid-row="${rowIndex}"][data-grid-column="${columnIndex}"]`,
      );
      if (next) {
        event.preventDefault();
        next.focus();
        if (next instanceof HTMLInputElement) next.select();
        return;
      }
      rowIndex += delta[0];
      columnIndex += delta[1];
    }
  };

  const columnTotals = columns.map((_, index) => sum(rows.map((row) => row.values[index] ?? '')));
  const grandTotal = columnTotals.reduce((total, value) => total + value, 0n);

  return (
    <div
      ref={container}
      role="region"
      aria-label={caption}
      tabIndex={0}
      data-slot="money-grid"
      onKeyDown={handleKeyDown}
      className={cn(
        'border-border focus-visible:ring-ring/50 max-h-[70vh] overflow-auto rounded-lg border outline-none focus-visible:ring-[3px]',
        className,
      )}
    >
      <table className="w-full border-separate border-spacing-0 text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className={cn(
                FIXED_HEAD,
                FIXED_FIRST,
                'z-20 h-10 min-w-48 px-3 text-left font-medium',
              )}
            >
              {rowHeader}
            </th>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={cn(FIXED_HEAD, 'h-10 min-w-36 px-3 text-right font-medium')}
              >
                {column.label}
                {column.sublabel ? (
                  <span className="text-muted-foreground block text-xs font-normal">
                    {column.sublabel}
                  </span>
                ) : null}
              </th>
            ))}
            {hideRowTotals ? null : (
              <th
                scope="col"
                className={cn(FIXED_HEAD, 'h-10 min-w-36 px-3 text-right font-medium')}
              >
                {rowTotalLabel}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={row.id}>
              <th
                scope="row"
                className={cn(
                  FIXED_FIRST,
                  'bg-background border-border border-b px-3 text-left font-normal',
                )}
              >
                {row.label}
              </th>
              {columns.map((column, columnIndex) => {
                const value = row.values[columnIndex] ?? '';
                const cellLabel = `${row.accessibleLabel ?? textOf(row.label, row.id)}, ${column.accessibleLabel ?? textOf(column.label, column.id)}`;
                return (
                  <td key={column.id} className="border-border border-b px-2 py-1 text-right">
                    {readOnly || row.readOnly ? (
                      <MoneyText value={value || '0.00'} />
                    ) : (
                      <MoneyInput
                        aria-label={cellLabel}
                        data-grid-row={rowIndex}
                        data-grid-column={columnIndex}
                        className="text-right"
                        value={value}
                        onValueChange={(next) => onCellChange(row.id, columnIndex, next)}
                      />
                    )}
                  </td>
                );
              })}
              {hideRowTotals ? null : (
                <td className="border-border border-b px-3 text-right font-medium">
                  <MoneyText value={centsToDecimal(sum(row.values))} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
        {hideColumnTotals ? null : (
          <tfoot>
            <tr className="font-semibold">
              <th scope="row" className={cn(FIXED_FIRST, 'bg-muted h-10 px-3 text-left')}>
                {columnTotalLabel}
              </th>
              {columnTotals.map((total, index) => (
                <td key={columns[index]?.id} className="bg-muted px-3 text-right">
                  <MoneyText value={centsToDecimal(total)} />
                </td>
              ))}
              {hideRowTotals ? null : (
                <td className="bg-muted px-3 text-right">
                  <MoneyText value={centsToDecimal(grandTotal)} />
                </td>
              )}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

export { MoneyGrid };
