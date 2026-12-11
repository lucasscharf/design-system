// Tabela responsiva: no computador é uma tabela; no celular cada linha vira um cartão com
// "rótulo: valor". Um único DOM (só CSS muda), com papéis ARIA explícitos de tabela.
// Com `selection`, ganha uma caixa por linha e a de "escolher todas" (com estado indeterminado).
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type DataTableColumn<Row> = {
  /** Identificador estável da coluna. */
  id: string;
  header: string;
  cell: (row: Row) => React.ReactNode;
  /** Alinha à direita (valores). */
  align?: 'left' | 'right';
  /** No cartão do celular, mostra só o valor (sem o rótulo), em destaque. */
  primary?: boolean;
  className?: string;
};

export type DataTableSelection<Row> = {
  /** Chaves (`getRowKey`) das linhas escolhidas. */
  selectedKeys: ReadonlySet<string>;
  onSelectionChange: (keys: ReadonlySet<string>) => void;
  /** Rótulo falado da caixa de cada linha, por exemplo `Escolher ${row.description}`. */
  rowLabel: (row: Row) => string;
  /** Rótulo da caixa do cabeçalho. */
  selectAllLabel?: string;
  /** Limite de linhas escolhidas (lote de até 50). Atingido o limite, as demais ficam desabilitadas. */
  maxSelected?: number;
  /** Linhas que não podem ser escolhidas. */
  isRowDisabled?: (row: Row) => boolean;
};

export type DataTableProps<Row> = {
  /** Descrição da tabela para leitores de tela. */
  caption: string;
  columns: ReadonlyArray<DataTableColumn<Row>>;
  rows: ReadonlyArray<Row>;
  getRowKey: (row: Row) => string;
  selection?: DataTableSelection<Row>;
  className?: string;
};

// Área de toque de 44 px em volta da caixa nativa. Não usa `Checkbox` porque este não tem o estado
// indeterminado do "escolher todas" (só se define pela propriedade DOM) nem aceita só `aria-label`.
function SelectBox({
  label,
  checked,
  indeterminate = false,
  disabled,
  onChange,
}: {
  label: string;
  checked: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onChange: () => void;
}) {
  return (
    <label className="min-h-touch min-w-touch md:-my-3 inline-flex cursor-pointer items-center justify-center has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60">
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        ref={(element) => {
          if (element) element.indeterminate = indeterminate;
        }}
        className="accent-primary focus-visible:ring-ring/50 size-5 rounded outline-none focus-visible:ring-[3px]"
      />
    </label>
  );
}

function DataTable<Row>({
  caption,
  columns,
  rows,
  getRowKey,
  selection,
  className,
}: DataTableProps<Row>) {
  const selected = selection?.selectedKeys;
  const limit = selection?.maxSelected ?? Number.POSITIVE_INFINITY;
  const limitReached = (selected?.size ?? 0) >= limit;
  const isDisabled = (row: Row) => selection?.isRowDisabled?.(row) ?? false;
  const selectable = rows.filter((row) => !isDisabled(row));
  const chosenCount = selectable.filter((row) => selected?.has(getRowKey(row))).length;
  const allChosen = selectable.length > 0 && chosenCount === selectable.length;

  const toggleRow = (row: Row) => {
    if (!selection || !selected) return;
    const next = new Set(selected);
    const key = getRowKey(row);
    if (!next.delete(key)) next.add(key);
    selection.onSelectionChange(next);
  };
  // Com o limite, "todas" escolhe as primeiras linhas até completá-lo.
  const toggleAll = () => {
    if (!selection || !selected) return;
    const next = new Set(selected);
    if (allChosen || (limitReached && chosenCount > 0)) {
      for (const row of selectable) next.delete(getRowKey(row));
    } else {
      for (const row of selectable) {
        if (next.size >= limit) break;
        next.add(getRowKey(row));
      }
    }
    selection.onSelectionChange(next);
  };

  return (
    <div data-slot="data-table" className={cn('w-full md:overflow-x-auto', className)}>
      <table role="table" className="w-full border-collapse text-sm max-md:block">
        <caption className="sr-only">{caption}</caption>
        {/* Uma só caixa "todas": no celular a célula dela vira a barra acima dos cartões e os outros
            cabeçalhos ficam só para leitor de tela. Duas caixas escondidas por CSS confundem quem
            consulta a página sem CSS (testes, leitores antigos). */}
        <thead className="max-md:block">
          <tr role="row" className="border-border max-md:flex md:border-b">
            {selection ? (
              <th
                role="columnheader"
                scope="col"
                className="h-touch max-md:border-border w-12 px-3 text-left max-md:mb-3 max-md:flex max-md:w-full max-md:items-center max-md:gap-3 max-md:border-b max-md:px-0 max-md:pb-2"
              >
                <SelectBox
                  label={selection.selectAllLabel ?? 'Escolher todas as linhas'}
                  checked={allChosen}
                  indeterminate={!allChosen && chosenCount > 0}
                  disabled={selectable.length === 0}
                  onChange={toggleAll}
                />
                <span aria-hidden="true" className="text-sm font-normal md:hidden">
                  {selection.selectAllLabel ?? 'Escolher todas as linhas'}
                </span>
              </th>
            ) : null}
            {columns.map((column) => (
              <th
                key={column.id}
                role="columnheader"
                scope="col"
                className={cn(
                  'text-muted-foreground h-10 px-3 text-left font-medium whitespace-nowrap max-md:sr-only',
                  column.align === 'right' && 'text-right',
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:flex max-md:flex-col max-md:gap-3">
          {rows.map((row) => (
            <tr
              key={getRowKey(row)}
              role="row"
              className={cn(
                'border-border hover:bg-muted/50 border-b max-md:relative max-md:flex max-md:flex-col max-md:gap-1 max-md:rounded-lg max-md:border max-md:p-3',
                selection && 'max-md:pr-14',
              )}
            >
              {selection ? (
                <td className="px-3 py-3 align-middle max-md:absolute max-md:top-1 max-md:right-1 max-md:p-0">
                  <SelectBox
                    label={selection.rowLabel(row)}
                    checked={selected?.has(getRowKey(row)) ?? false}
                    disabled={isDisabled(row) || (limitReached && !selected?.has(getRowKey(row)))}
                    onChange={() => toggleRow(row)}
                  />
                </td>
              ) : null}
              {columns.map((column) => (
                <td
                  key={column.id}
                  data-label={column.header}
                  className={cn(
                    'px-3 py-3 align-middle md:whitespace-nowrap',
                    column.align === 'right' && 'md:text-right',
                    'max-md:flex max-md:items-center max-md:justify-between max-md:gap-3 max-md:p-0',
                    column.primary
                      ? 'max-md:text-base max-md:font-semibold'
                      : 'max-md:before:text-muted-foreground max-md:before:content-[attr(data-label)]',
                    column.className,
                  )}
                >
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { DataTable };
