'use client';

// Calendário de um mês para escolher um dia (disponibilidade de áreas comuns). Dias
// indisponíveis ficam desabilitados e anunciam o motivo; navegação por Tab entre os dias.
import { daysInMonth, formatCompetenceTitle, weekday } from '../lib/date.js';
import { cn } from '../lib/utils.js';

export type CalendarDay = {
  available: boolean;
  /** Texto curto do motivo de indisponibilidade ("Reservado", "Muito em cima"). */
  note?: string;
};

export type MonthCalendarProps = {
  /** Competência `YYYY-MM` exibida. */
  month: string;
  /** Situação por data `YYYY-MM-DD`; datas ausentes ficam desabilitadas. */
  days: Readonly<Record<string, CalendarDay>>;
  selected?: string | null;
  onSelect: (date: string) => void;
  className?: string;
};

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function MonthCalendar({ month, days, selected, onSelect, className }: MonthCalendarProps) {
  const total = daysInMonth(month);
  const offset = weekday(`${month}-01`);
  const cells: Array<string | null> = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: total }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`),
  ];

  return (
    <div data-slot="month-calendar" className={cn('flex flex-col gap-2', className)}>
      <p className="sr-only">{formatCompetenceTitle(month)}</p>
      <div
        className="text-muted-foreground grid grid-cols-7 gap-1 text-center text-xs font-medium"
        aria-hidden
      >
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((date, index) => {
          if (!date) return <span key={`empty-${index}`} />;
          const info = days[date];
          const available = info?.available ?? false;
          const isSelected = selected === date;
          const dayNumber = Number(date.slice(8));
          const [y, m] = date.split('-');
          const label = `${dayNumber}/${m}/${y}${available ? ', disponível' : `, indisponível${info?.note ? `: ${info.note}` : ''}`}`;
          return (
            <button
              key={date}
              type="button"
              disabled={!available}
              aria-pressed={isSelected}
              aria-label={label}
              onClick={() => onSelect(date)}
              className={cn(
                'min-h-touch flex flex-col items-center justify-center rounded-md border text-sm font-medium tabular-nums outline-none',
                'focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                available
                  ? 'border-border bg-background hover:bg-accent'
                  : 'bg-muted text-muted-foreground cursor-not-allowed border-transparent line-through',
                isSelected &&
                  'bg-primary text-primary-foreground hover:bg-primary border-transparent',
              )}
            >
              {dayNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { MonthCalendar };
