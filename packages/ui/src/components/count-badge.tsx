// Selo numérico, como o total de pendências ao lado de um item de menu. Com 0 não aparece.
// O número vai como imagem com rótulo falado ("3 pendências"), e acima de `max` mostra "99+".
import { cva, type VariantProps } from 'class-variance-authority';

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

export type CountBadgeProps = VariantProps<typeof countBadgeVariants> & {
  count: number;
  /** Acima disso mostra `max+`. Padrão: 99. */
  max?: number;
  /** Substantivo no singular para o rótulo falado. Padrão: "item". */
  unit?: string;
  /** Plural do substantivo. Padrão: `unit` + "s" ("itens" para o padrão). */
  unitPlural?: string;
  /** Mostra o selo mesmo com 0. */
  showZero?: boolean;
  className?: string;
};

function CountBadge({
  count,
  max = 99,
  unit = 'item',
  unitPlural,
  showZero = false,
  variant,
  className,
}: CountBadgeProps) {
  if (count <= 0 && !showZero) return null;
  const value = Math.max(0, Math.floor(count));
  const noun = value === 1 ? unit : (unitPlural ?? (unit === 'item' ? 'itens' : `${unit}s`));
  return (
    <span
      data-slot="count-badge"
      role="img"
      aria-label={`${value} ${noun}`}
      className={cn(countBadgeVariants({ variant }), className)}
    >
      {value > max ? `${max}+` : value}
    </span>
  );
}

export { CountBadge, countBadgeVariants };
