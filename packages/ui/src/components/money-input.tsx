'use client';

// Componente de domínio: campo de valor em reais.
import * as React from 'react';

import { Input } from './input.js';
import { formatBRL, MAX_MONEY_DIGITS, typedTextToDecimal } from '../lib/money.js';
import { cn } from '../lib/utils.js';

export type MoneyInputProps = Omit<
  React.ComponentProps<'input'>,
  'value' | 'defaultValue' | 'onChange' | 'type'
> & {
  /** Valor como string decimal da API (`"1234.56"`) ou `""` quando vazio. */
  value?: string;
  defaultValue?: string;
  /** Recebe sempre string decimal com 2 casas (`"1234.56"`) ou `""`. */
  onValueChange?: (value: string) => void;
  /** Quantidade máxima de dígitos, incluindo os centavos. Padrão: 14 (NUMERIC(14,2)). */
  maxDigits?: number;
};

/**
 * Campo de dinheiro em BRL. O usuário digita só números, que preenchem os centavos da direita
 * para a esquerda (como em apps de banco): `1`, `2`, `3` mostra `R$ 1,23`.
 * Com `name`, envia o valor decimal num `<input type="hidden">` para formulários nativos.
 */
function MoneyInput({
  value,
  defaultValue = '',
  onValueChange,
  maxDigits = MAX_MONEY_DIGITS,
  name,
  placeholder = 'R$ 0,00',
  className,
  ...props
}: MoneyInputProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;
  const display = current ? (formatBRL(current) ?? '') : '';

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = typedTextToDecimal(event.target.value, maxDigits);
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <>
      <Input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        data-slot="money-input"
        placeholder={placeholder}
        value={display}
        onChange={handleChange}
        className={cn('tabular-nums', className)}
        {...props}
      />
      {name ? <input type="hidden" name={name} value={current} /> : null}
    </>
  );
}

export { MoneyInput };
