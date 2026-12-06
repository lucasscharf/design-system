// Estado vazio: explica por que não há nada e qual o próximo passo.
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type EmptyStateProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  icon?: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Ação principal (por exemplo, "Lançar despesa"). */
  action?: React.ReactNode;
};

function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        'border-border flex flex-col items-center gap-3 rounded-lg border border-dashed px-4 py-10 text-center',
        className,
      )}
      {...props}
    >
      {Icon ? (
        <span className="bg-muted text-muted-foreground flex size-12 items-center justify-center rounded-full">
          <Icon className="size-6" aria-hidden />
        </span>
      ) : null}
      <p className="text-base font-semibold">{title}</p>
      {description ? (
        <p className="text-muted-foreground max-w-prose text-sm">{description}</p>
      ) : null}
      {action ? <div className="mt-2 flex flex-wrap justify-center gap-2">{action}</div> : null}
    </div>
  );
}

export { EmptyState };
