'use client';

// Período com data inicial e final (filtros de auditoria e relatórios). Usa o seletor de
// data nativo, que abre o calendário do sistema no celular. Datas como `YYYY-MM-DD`; vazio
// é "sem limite". Período invertido é sinalizado nos dois campos e anunciado.
import * as React from 'react';

import { Input } from './input.js';
import { Label } from './label.js';
import { cn } from '../lib/utils.js';

export type DateRange = { from: string; to: string };

export type DateRangePickerProps = {
  value: DateRange;
  onValueChange: (value: DateRange) => void;
  /** Menor e maior data permitidas (`YYYY-MM-DD`). */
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
  const message = error ?? (inverted ? INVERTED_MESSAGE : undefined);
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
            min={min}
            max={value.to && (!max || value.to < max) ? value.to : max}
            disabled={disabled}
            aria-invalid={message ? true : undefined}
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
            min={value.from && (!min || value.from > min) ? value.from : min}
            max={max}
            disabled={disabled}
            aria-invalid={message ? true : undefined}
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
