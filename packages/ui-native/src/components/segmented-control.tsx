// Escolha de uma opção entre poucas, em segmentos lado a lado (`radiogroup`). Para alternar
// o conteúdo da tela, use `Tabs`.
import type * as React from 'react';
import { Pressable, View } from 'react-native';

import { Text } from './text';
import { cn } from '../lib/utils';

type SegmentedControlOption = {
  value: string;
  label: string;
  /** Nome falado, quando diferente do texto visível. */
  accessibilityLabel?: string;
  disabled?: boolean;
  testID?: string;
};

type SegmentedControlProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
  options: readonly SegmentedControlOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Nome do grupo para leitores de tela. */
  accessibilityLabel: string;
  /** Desabilita todas as opções. */
  disabled?: boolean;
};

function SegmentedControl({
  options,
  value,
  onValueChange,
  accessibilityLabel,
  disabled,
  className,
  ...props
}: SegmentedControlProps) {
  return (
    <View
      {...props}
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      className={cn('bg-muted flex-row rounded-lg p-1', className)}
    >
      {options.map((option) => {
        const checked = option.value === value;
        const isDisabled = disabled || option.disabled;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityLabel={option.accessibilityLabel ?? option.label}
            accessibilityState={{ checked, selected: checked, disabled: !!isDisabled }}
            disabled={isDisabled}
            onPress={() => {
              if (!checked) onValueChange(option.value);
            }}
            testID={option.testID}
            className={cn(
              'min-h-touch flex-1 items-center justify-center rounded-md px-2',
              checked && 'bg-background',
              isDisabled && 'opacity-50',
            )}
          >
            <Text className={cn('text-sm', checked ? 'font-semibold' : 'text-muted-foreground')}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export { SegmentedControl };
export type { SegmentedControlOption, SegmentedControlProps };
