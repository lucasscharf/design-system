// Tabela responsiva: no computador é uma tabela; no celular cada linha vira um cartão com
// "rótulo: valor". Um único DOM (só CSS muda), com papéis ARIA explícitos de tabela.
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

export type DataTableProps<Row> = {
  /** Descrição da tabela para leitores de tela. */
  caption: string;
  columns: ReadonlyArray<DataTableColumn<Row>>;
  rows: ReadonlyArray<Row>;
  getRowKey: (row: Row) => string;
  className?: string;
};

function DataTable<Row>({ caption, columns, rows, getRowKey, className }: DataTableProps<Row>) {
  return (
    <div data-slot="data-table" className={cn('w-full md:overflow-x-auto', className)}>
      <table role="table" className="w-full border-collapse text-sm max-md:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only">
          <tr role="row" className="border-border border-b">
            {columns.map((column) => (
              <th
                key={column.id}
                role="columnheader"
                scope="col"
                className={cn(
                  'text-muted-foreground h-10 px-3 text-left font-medium whitespace-nowrap',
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
              className="border-border hover:bg-muted/50 border-b max-md:flex max-md:flex-col max-md:gap-1 max-md:rounded-lg max-md:border max-md:p-3"
            >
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
