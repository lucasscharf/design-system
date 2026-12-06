// Número em destaque do painel (saldo do caixa, quem pagou etc.): grande e legível.
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type StatCardProps = Omit<React.ComponentProps<'section'>, 'title'> & {
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
};

function StatCard({ label, value, hint, icon: Icon, className, ...props }: StatCardProps) {
  return (
    <section
      data-slot="stat-card"
      className={cn(
        'bg-card text-card-foreground border-border flex flex-col gap-1 rounded-xl border p-4 shadow-xs',
        className,
      )}
      {...props}
    >
      <p className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
        {Icon ? <Icon className="size-4" aria-hidden /> : null}
        {label}
      </p>
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
      {hint ? <div className="text-muted-foreground text-sm">{hint}</div> : null}
    </section>
  );
}

export { StatCard };
