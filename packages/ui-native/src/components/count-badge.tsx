// Selo numérico, como o total de pendências. Com 0 não aparece. Acima de `max` mostra "99+";
// o rótulo falado traz sempre o número exato ("3 pendências").
import { cva, type VariantProps } from 'class-variance-authority';
import { View, type ViewProps } from 'react-native';

import { Text } from './text';
import { cn } from '../lib/utils';

const countBadgeVariants = cva(
  'min-w-6 items-center justify-center self-start rounded-full px-2 py-0.5',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        destructive: 'bg-destructive',
        muted: 'bg-muted',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

const countBadgeTextVariants = cva('text-xs font-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      muted: 'text-muted-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

type CountBadgeUnit =
  | { unit?: undefined; unitPlural?: undefined }
  /** Substantivo do rótulo falado, sempre com singular e plural ("pendência", "pendências"). */
  | { unit: string; unitPlural: string };

type CountBadgeProps = Omit<ViewProps, 'children'> &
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
    <View
      {...props}
      accessible
      accessibilityRole="text"
      accessibilityLabel={`${value} ${value === 1 ? unit : unitPlural}`}
      className={cn(countBadgeVariants({ variant }), className)}
    >
      <Text
        className={cn(countBadgeTextVariants({ variant }), 'text-center')}
        importantForAccessibility="no"
      >
        {value > max ? `${max}+` : value}
      </Text>
    </View>
  );
}

export { CountBadge, countBadgeTextVariants, countBadgeVariants };
export type { CountBadgeProps };
