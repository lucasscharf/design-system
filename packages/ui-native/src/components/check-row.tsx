// Linha com caixa de seleção: a linha inteira é tocável (44 px, `min-h-touch`) e o rótulo falado
// vem do próprio texto, então várias linhas na mesma lista se distinguem para o leitor de tela.
import { Pressable, View, type PressableProps } from 'react-native';

import { Text } from './text';
import { cn } from '../lib/utils';

type CheckRowProps = Omit<PressableProps, 'children' | 'onPress'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  /** Texto de apoio abaixo do rótulo. */
  description?: string;
};

function CheckRow({
  checked,
  onCheckedChange,
  label,
  description,
  disabled,
  className,
  ...props
}: CheckRowProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole="checkbox"
      accessibilityLabel={description ? `${label}. ${description}` : label}
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      className={cn(
        'min-h-touch flex-row items-center gap-3 rounded-md py-2',
        disabled && 'opacity-50',
        className,
      )}
    >
      <View
        className={cn(
          'size-6 items-center justify-center rounded border-2',
          checked ? 'bg-primary border-primary' : 'border-input',
        )}
      >
        {checked ? <Text className="text-primary-foreground text-sm font-bold">✓</Text> : null}
      </View>
      <View className="flex-1 gap-0.5">
        <Text className="text-sm font-medium">{label}</Text>
        {description ? <Text className="text-muted-foreground text-sm">{description}</Text> : null}
      </View>
    </Pressable>
  );
}

export { CheckRow };
export type { CheckRowProps };
