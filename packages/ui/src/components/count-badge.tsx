// Selo numérico, como o total de pendências ao lado de um item de menu. Com 0 não aparece.
// O número vai como imagem com rótulo falado ("3 pendências"), e acima de `max` mostra "99+".
import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

const countBadgeVariants = cva(
  'inline-flex min-w-6 shrink-0 items-center justify-center rounded-full px-2 text-center text-xs font-semibold tabular-nums',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
        muted: 'bg-muted text-muted-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

type CountBadgeUnit =
  | { unit?: undefined; unitPlural?: undefined }
  /** Substantivo do rótulo falado, sempre com singular e plural ("pendência", "pendências"). */
  | { unit: string; unitPlural: string };

export type CountBadgeProps = Omit<React.ComponentProps<'span'>, 'children'> &
  VariantProps<typeof countBadgeVariants> &
  CountBadgeUnit & {
    count: number;
    /** Acima disso mostra `max+`. Padrão: 99. */
    max?: number;
    /** Mostra o selo mesmo com 0. */
    showZero?: boolean;
  };

function CountBadge({
  count,
  max = 99,
  unit = 'item',
  unitPlural = 'itens',
  showZero = false,
  variant,
  className,
  ...props
}: CountBadgeProps) {
  const value = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  if (value === 0 && !showZero) return null;
  return (
    <span
      data-slot="count-badge"
      {...props}
      role="img"
      aria-label={`${value} ${value === 1 ? unit : unitPlural}`}
      className={cn(countBadgeVariants({ variant }), className)}
    >
      {value > max ? `${max}+` : value}
    </span>
  );
}

export { CountBadge, countBadgeVariants };
