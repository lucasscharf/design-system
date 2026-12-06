// Componente de domínio: exibe um valor em reais.
import type * as React from 'react';

import { decimalToCents, formatBRL } from '../lib/money.js';
import { cn } from '../lib/utils.js';

export type MoneyTextProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  /** Valor como string decimal da API (`"1234.56"`, `"-80.00"`). */
  value: string;
  /** Pinta positivos de verde e negativos de vermelho (entradas e saídas do caixa). */
  colorize?: boolean;
  /** Texto exibido quando o valor é inválido. */
  fallback?: string;
};

function MoneyText({
  value,
  colorize = false,
  fallback = '—',
  className,
  ...props
}: MoneyTextProps) {
  const formatted = formatBRL(value);
  const cents = decimalToCents(value);
  const tone =
    colorize && cents !== null
      ? cents < 0n
        ? 'text-destructive'
        : cents > 0n
          ? 'text-success'
          : undefined
      : undefined;

  return (
    <span
      data-slot="money-text"
      className={cn('tabular-nums whitespace-nowrap', tone, className)}
      {...props}
    >
      {formatted ?? fallback}
    </span>
  );
}

export { MoneyText };
