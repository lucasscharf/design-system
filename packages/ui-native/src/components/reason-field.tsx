// Campo de motivo obrigatório, com contador e aviso do mínimo (reprovar, cancelar). O texto é
// controlado pelo pai; `isReasonValid` diz se já dá para confirmar.
import { View } from 'react-native';

import { Input } from './input';
import { Text } from './text';
import { cn } from '../lib/utils';

const DEFAULT_MIN = 3;
const DEFAULT_MAX = 500;

/** Motivo válido: tem o mínimo de caracteres, sem contar espaços nas pontas. */
function isReasonValid(value: string, minLength = DEFAULT_MIN): boolean {
  return value.trim().length >= minLength;
}

type ReasonFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  /** Rótulo falado e visível do campo. */
  label?: string;
  minLength?: number;
  maxLength?: number;
  placeholder?: string;
  /** Erro do servidor, mostrado abaixo do campo. */
  error?: string;
  editable?: boolean;
  testID?: string;
  className?: string;
};

function ReasonField({
  value,
  onChangeText,
  label = 'Motivo',
  minLength = DEFAULT_MIN,
  maxLength = DEFAULT_MAX,
  placeholder,
  error,
  editable = true,
  testID,
  className,
}: ReasonFieldProps) {
  const missing = minLength - value.trim().length;
  const status =
    missing > 0
      ? `Escreva pelo menos ${minLength} caracteres (faltam ${missing}).`
      : 'Motivo suficiente.';
  return (
    <View className={cn('gap-2', className)}>
      <Text className="text-sm font-medium">{label} (obrigatório)</Text>
      <Input
        value={value}
        onChangeText={onChangeText}
        multiline
        numberOfLines={3}
        maxLength={maxLength}
        textAlignVertical="top"
        editable={editable}
        placeholder={placeholder}
        accessibilityLabel={`${label}, obrigatório`}
        accessibilityHint={status}
        aria-invalid={error ? true : undefined}
        className="h-auto min-h-24 py-2"
        testID={testID}
      />
      <Text
        className="text-muted-foreground text-sm"
        accessibilityLiveRegion="polite"
        testID={testID ? `${testID}-counter` : undefined}
      >
        {value.length}/{maxLength}. {status}
      </Text>
      {error ? (
        <Text className="text-destructive text-sm" accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

export { isReasonValid, ReasonField };
export type { ReasonFieldProps };
