'use client';

// Período com data inicial e final (filtros de auditoria e relatórios). Usa o seletor de
// data nativo, que abre o calendário do sistema no celular. Datas como `YYYY-MM-DD`; vazio
// é "sem limite". Período invertido é sinalizado nos dois campos e anunciado.
import * as React from 'react';

import { Input } from './input.js';
import { Label } from './label.js';
import { formatDate } from '../lib/date.js';
import { cn } from '../lib/utils.js';

export type DateRange = { from: string; to: string };

export type DateRangePickerProps = {
  value: DateRange;
  onValueChange: (value: DateRange) => void;
  /** Menor e maior data permitidas (`YYYY-MM-DD`). Se `min` for depois de `max`, os dois são ignorados. */
  min?: string;
  max?: string;
  fromLabel?: string;
  toLabel?: string;
  /** Nome do grupo para leitores de tela. */
  ariaLabel?: string;
  /** Erro de fora, como o do servidor; tem prioridade sobre o de período invertido. */
  error?: React.ReactNode;
  disabled?: boolean;
  className?: string;
};

const INVERTED_MESSAGE = 'A data inicial não pode ser depois da data final.';

function outsideMessage(min?: string, max?: string): string {
  if (min && max) return `Informe datas entre ${formatDate(min)} e ${formatDate(max)}.`;
  if (min) return `Informe datas a partir de ${formatDate(min)}.`;
  return `Informe datas até ${formatDate(max)}.`;
}

function DateRangePicker({
  value,
  onValueChange,
  min,
  max,
  fromLabel = 'De',
  toLabel = 'Até',
  ariaLabel = 'Período',
  error,
  disabled,
  className,
}: DateRangePickerProps) {
  const id = React.useId();
  const inverted = value.from !== '' && value.to !== '' && value.from > value.to;
  const limitsValid = !(min && max && min > max);
  const lower = limitsValid ? min : undefined;
  const upper = limitsValid ? max : undefined;
  const outside = (date: string) =>
    date !== '' && ((lower !== undefined && date < lower) || (upper !== undefined && date > upper));
  const fromOutside = outside(value.from);
  const toOutside = outside(value.to);
  const message =
    error ||
    (inverted ? INVERTED_MESSAGE : undefined) ||
    (fromOutside || toOutside ? outsideMessage(lower, upper) : undefined);
  const errorId = message ? `${id}-error` : undefined;
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-slot="date-range-picker"
      className={cn('flex flex-col gap-2', className)}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-from`}>{fromLabel}</Label>
          <Input
            id={`${id}-from`}
            type="date"
            value={value.from}
            min={lower}
            max={value.to && (!upper || value.to < upper) ? value.to : upper}
            disabled={disabled}
            aria-invalid={error || inverted || fromOutside ? true : undefined}
            aria-describedby={errorId}
            onChange={(event) => onValueChange({ ...value, from: event.target.value })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-to`}>{toLabel}</Label>
          <Input
            id={`${id}-to`}
            type="date"
            value={value.to}
            min={value.from && (!lower || value.from > lower) ? value.from : lower}
            max={upper}
            disabled={disabled}
            aria-invalid={error || inverted || toOutside ? true : undefined}
            aria-describedby={errorId}
            onChange={(event) => onValueChange({ ...value, to: event.target.value })}
          />
        </div>
      </div>
      {message ? (
        <p id={errorId} role="alert" className="text-destructive text-sm font-medium">
          {message}
        </p>
      ) : null}
    </div>
  );
}

export { DateRangePicker };
