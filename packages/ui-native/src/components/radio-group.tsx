// Grupo de opções excludentes com rótulo e descrição opcional. Cada opção tem área de toque
// de 44 px (`min-h-touch`). Feito à mão sobre `Pressable`, sem primitivo externo.
import * as React from 'react';
import { Pressable, View, type PressableProps } from 'react-native';

import { Text } from './text';
import { cn } from '../lib/utils';

type RadioGroupContextValue = {
  value: string | undefined;
  onValueChange: (value: string) => void;
  disabled?: boolean;
};

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

type RadioGroupProps = React.ComponentProps<typeof View> & {
  value: string | undefined;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  /** Nome do grupo para leitores de tela. */
  accessibilityLabel?: string;
};

function RadioGroup({ value, onValueChange, disabled, className, ...props }: RadioGroupProps) {
  const context = React.useMemo(
    () => ({ value, onValueChange, disabled }),
    [value, onValueChange, disabled],
  );
  return (
    <RadioGroupContext.Provider value={context}>
      <View accessibilityRole="radiogroup" className={cn('gap-2', className)} {...props} />
    </RadioGroupContext.Provider>
  );
}

type RadioGroupItemProps = Omit<PressableProps, 'children' | 'onPress'> & {
  value: string;
  label: string;
  /** Texto de apoio abaixo do rótulo. */
  description?: string;
};

function RadioGroupItem({
  value,
  label,
  description,
  disabled,
  className,
  ...props
}: RadioGroupItemProps) {
  const group = React.useContext(RadioGroupContext);
  if (!group) throw new Error('RadioGroupItem precisa estar dentro de um RadioGroup.');
  const checked = group.value === value;
  const isDisabled = disabled || group.disabled;
  return (
    <Pressable
      {...props}
      accessibilityRole="radio"
      accessibilityLabel={description ? `${label}. ${description}` : label}
      accessibilityState={{ checked, selected: checked, disabled: !!isDisabled }}
      disabled={isDisabled}
      onPress={() => {
        if (!checked) group.onValueChange(value);
      }}
      className={cn(
        'min-h-touch flex-row items-start gap-3 rounded-md py-2',
        isDisabled && 'opacity-50',
        className,
      )}
    >
      <View
        className={cn(
          'mt-0.5 size-5 items-center justify-center rounded-full border',
          checked ? 'border-primary' : 'border-input',
        )}
      >
        {checked ? <View className="bg-primary size-2.5 rounded-full" /> : null}
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-sm font-medium">{label}</Text>
        {description ? <Text className="text-muted-foreground text-sm">{description}</Text> : null}
      </View>
    </Pressable>
  );
}

export { RadioGroup, RadioGroupItem };
export type { RadioGroupItemProps, RadioGroupProps };
