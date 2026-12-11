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

type CountBadgeProps = Omit<ViewProps, 'children'> &
  VariantProps<typeof countBadgeVariants> & {
    count: number;
    /** Acima disso mostra `max+`. Padrão: 99. */
    max?: number;
    /** Substantivo no singular para o rótulo falado. Padrão: "item". */
    unit?: string;
    /** Plural do substantivo. Padrão: `unit` + "s" ("itens" para o padrão). */
    unitPlural?: string;
    /** Mostra o selo mesmo com 0. */
    showZero?: boolean;
  };

function CountBadge({
  count,
  max = 99,
  unit = 'item',
  unitPlural,
  showZero = false,
  variant,
  className,
  ...props
}: CountBadgeProps) {
  if (count <= 0 && !showZero) return null;
  const value = Math.max(0, Math.floor(count));
  const noun = value === 1 ? unit : (unitPlural ?? (unit === 'item' ? 'itens' : `${unit}s`));
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={`${value} ${noun}`}
      className={cn(countBadgeVariants({ variant }), className)}
      {...props}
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
