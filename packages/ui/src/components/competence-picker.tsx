'use client';

// Componente de domínio: escolha da competência (mês de referência), com setas anterior/próximo.
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import { Button } from './button.js';
import { addMonths, formatCompetenceTitle } from '../lib/date.js';
import { cn } from '../lib/utils.js';

export type CompetencePickerProps = {
  /** Competência `YYYY-MM`. */
  value: string;
  onChange: (value: string) => void;
  /** Limites opcionais (`YYYY-MM`), comparados como texto. */
  min?: string;
  max?: string;
  className?: string;
  /** Rótulo para leitores de tela. Padrão: "Mês de referência". */
  label?: string;
};

function CompetencePicker({
  value,
  onChange,
  min,
  max,
  className,
  label = 'Mês de referência',
}: CompetencePickerProps) {
  const previous = addMonths(value, -1);
  const next = addMonths(value, 1);
  return (
    <div
      role="group"
      aria-label={label}
      data-slot="competence-picker"
      className={cn('border-border inline-flex items-center gap-1 rounded-lg border', className)}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Mês anterior"
        disabled={min ? previous < min : false}
        onClick={() => onChange(previous)}
      >
        <ChevronLeftIcon aria-hidden />
      </Button>
      <span aria-live="polite" className="min-w-40 text-center text-sm font-semibold">
        {formatCompetenceTitle(value)}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Próximo mês"
        disabled={max ? next > max : false}
        onClick={() => onChange(next)}
      >
        <ChevronRightIcon aria-hidden />
      </Button>
    </div>
  );
}

export { CompetencePicker };
