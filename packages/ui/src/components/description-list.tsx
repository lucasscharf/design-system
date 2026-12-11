// Lista de rótulo e valor (`dl`), para as páginas de detalhe. Valor mascarado (CPF, conta, chave Pix)
// é dito por leitores de tela como "valor parcialmente oculto", para não ser lido como número solto.
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type DescriptionItem = {
  label: React.ReactNode;
  value?: React.ReactNode;
  /** O valor já vem mascarado pelo servidor (LGPD). */
  masked?: boolean;
  /** Não mostra o item (por exemplo, observação vazia). */
  hidden?: boolean;
};

export type DescriptionListProps = Omit<React.ComponentProps<'dl'>, 'children'> & {
  items: ReadonlyArray<DescriptionItem>;
  /** Texto para valor vazio. Padrão: `—`. */
  emptyText?: string;
  /** Texto falado para valor vazio. Padrão: "Sem valor". */
  emptyLabel?: string;
};

function DescriptionList({
  items,
  emptyText = '—',
  emptyLabel = 'Sem valor',
  className,
  ...props
}: DescriptionListProps) {
  return (
    <dl data-slot="description-list" className={cn('flex flex-col gap-3', className)} {...props}>
      {items
        .filter((item) => !item.hidden)
        .map((item, index) => {
          const empty = item.value === undefined || item.value === null || item.value === '';
          return (
            <div key={index} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
              <dt className="text-muted-foreground text-sm sm:w-48 sm:shrink-0">{item.label}</dt>
              <dd className="text-sm break-words">
                {empty ? (
                  <>
                    <span aria-hidden="true">{emptyText}</span>
                    <span className="sr-only">{emptyLabel}</span>
                  </>
                ) : (
                  <>
                    <span className={cn(item.masked && 'tabular-nums')}>{item.value}</span>
                    {item.masked ? (
                      <span className="sr-only"> (valor parcialmente oculto)</span>
                    ) : null}
                  </>
                )}
              </dd>
            </div>
          );
        })}
    </dl>
  );
}

export { DescriptionList };
