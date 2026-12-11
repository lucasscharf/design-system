'use client';

// Escolha de uma opção entre poucas, em segmentos lado a lado (WAI-ARIA radiogroup: setas
// movem e selecionam, Tab entra e sai do grupo). Para opções com descrição, use `RadioGroup`.
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type SegmentedControlOption = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type SegmentedControlProps = {
  options: readonly SegmentedControlOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Nome do grupo para leitores de tela (ex.: "Tipo de lançamento"). */
  ariaLabel: string;
  disabled?: boolean;
  /** Os segmentos dividem a largura em partes iguais. */
  fullWidth?: boolean;
  className?: string;
};

function SegmentedControl({
  options,
  value,
  onValueChange,
  ariaLabel,
  disabled,
  fullWidth,
  className,
}: SegmentedControlProps) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="segmented-control"
      aria-label={ariaLabel}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      orientation="horizontal"
      className={cn(
        'bg-muted text-muted-foreground inline-flex items-center rounded-lg p-[3px]',
        fullWidth && 'flex w-full',
        className,
      )}
    >
      {options.map((option) => (
        <RadioGroupPrimitive.Item
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          data-slot="segmented-control-item"
          className="data-[state=checked]:bg-background data-[state=checked]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 min-h-touch inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent px-3 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 data-[state=checked]:shadow-sm"
        >
          {option.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}

export { SegmentedControl };
