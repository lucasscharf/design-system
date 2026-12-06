// Logo principal do produto, igual ao `BrandLogo` de `@aleatoriosolucoes/ui`. No React Native o
// ícone não herda a cor do texto: passe a marca já na cor `primary-foreground` do tema.
import type * as React from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '../lib/utils';
import { Text } from './text';

type BrandLogoProps = Omit<ViewProps, 'children'> & {
  /** Marca do produto: um ícone do Lucide ou um SVG próprio. */
  mark: React.ReactNode;
  /** Nome do produto. */
  name: string;
  /** `md` para cabeçalhos; `lg` para telas de entrada. */
  size?: 'md' | 'lg';
  /** Mostra só a marca. O nome continua disponível para leitores de tela. */
  markOnly?: boolean;
};

function BrandLogo({
  mark,
  name,
  size = 'md',
  markOnly = false,
  className,
  ...props
}: BrandLogoProps) {
  return (
    <View
      accessible
      accessibilityLabel={name}
      className={cn('flex-row items-center', size === 'lg' ? 'gap-3' : 'gap-2', className)}
      {...props}
    >
      <View
        className={cn(
          'bg-primary items-center justify-center rounded-lg',
          size === 'lg' ? 'h-11 w-11' : 'h-9 w-9',
        )}
      >
        {mark}
      </View>
      {markOnly ? null : (
        <Text className={cn('font-semibold', size === 'lg' ? 'text-xl' : 'text-base')}>{name}</Text>
      )}
    </View>
  );
}

export { BrandLogo };
export type { BrandLogoProps };
