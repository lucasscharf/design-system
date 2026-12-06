// React Native Reusables (badge), escrito à mão no formato da CLI. Alteração local: variantes
// `success`, `warning`, `danger` e `muted` (fundos `*-subtle` dos tokens), iguais às do
// `Badge` de `@aleatoriosolucoes/ui`.
import { cva, type VariantProps } from 'class-variance-authority';
import { View, type ViewProps } from 'react-native';

import { TextClassContext } from './text';
import { cn } from '../lib/utils';

const badgeVariants = cva('flex-row items-center gap-1 self-start rounded-md border px-2 py-0.5', {
  variants: {
    variant: {
      default: 'bg-primary border-transparent',
      secondary: 'bg-secondary border-transparent',
      outline: 'border-border',
      success: 'bg-success-subtle border-transparent',
      warning: 'bg-warning-subtle border-transparent',
      danger: 'bg-destructive-subtle border-transparent',
      muted: 'bg-muted border-transparent',
    },
  },
  defaultVariants: { variant: 'default' },
});

const badgeTextVariants = cva('text-xs font-medium', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-foreground',
      success: 'text-success-subtle-foreground',
      warning: 'text-warning-subtle-foreground',
      danger: 'text-destructive-subtle-foreground',
      muted: 'text-muted-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
});

type BadgeProps = ViewProps & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <View className={cn(badgeVariants({ variant }), className)} {...props} />
    </TextClassContext.Provider>
  );
}

export { Badge, badgeTextVariants, badgeVariants };
export type { BadgeProps };
