'use client';

// Interruptor com rótulo clicável, para formulários e linhas de tabela (sem rótulo visível, use `ariaLabel`).
import * as React from 'react';

import { Label } from './label.js';
import { Switch } from './switch.js';
import { cn } from '../lib/utils.js';

export type SwitchFieldProps = {
  /** Id do interruptor; se omitido, é gerado. */
  id?: string;
  /** Texto visível. Sem ele, passe `ariaLabel`. */
  label?: React.ReactNode;
  ariaLabel?: string;
  checked: boolean;
  disabled?: boolean;
  className?: string;
  onCheckedChange: (checked: boolean) => void;
};

function SwitchField({
  id,
  label,
  ariaLabel,
  checked,
  disabled,
  className,
  onCheckedChange,
}: SwitchFieldProps) {
  const generated = React.useId();
  const switchId = id ?? generated;
  return (
    <div data-slot="switch-field" className={cn('min-h-touch flex items-center gap-3', className)}>
      <Switch
        id={switchId}
        aria-label={ariaLabel}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
      />
      {label ? <Label htmlFor={switchId}>{label}</Label> : null}
    </div>
  );
}

export { SwitchField };
