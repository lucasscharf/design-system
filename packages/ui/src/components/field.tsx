'use client';

// Componente de formulário: rótulo, campo, dica e mensagem de erro ligados por id e aria.
import * as React from 'react';

import { Label } from './label.js';
import { cn } from '../lib/utils.js';

export type FieldProps = {
  /** Id do campo; se omitido, é gerado. */
  id?: string;
  label: React.ReactNode;
  /** Explicação curta abaixo do campo, em linguagem simples. */
  hint?: React.ReactNode;
  /** Mensagem de erro; marca o campo com `aria-invalid`. */
  error?: React.ReactNode;
  required?: boolean;
  className?: string;
  /** Um único campo (`Input`, `NativeSelect`, `Textarea`, `MoneyInput`...). */
  children: React.ReactElement<Record<string, unknown>>;
};

/**
 * Envolve um campo com rótulo acessível. Injeta `id`, `aria-invalid`, `aria-describedby` e
 * `aria-required` no filho, para leitores de tela anunciarem dica e erro.
 */
function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  const generated = React.useId();
  const fieldId = id ?? generated;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div data-slot="field" className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={fieldId}>
        {label}
        {required ? (
          <span className="text-muted-foreground text-xs font-normal">(obrigatório)</span>
        ) : null}
      </Label>
      {React.cloneElement(children, {
        id: fieldId,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        'aria-required': required ? true : undefined,
      })}
      {hint ? (
        <p id={hintId} className="text-muted-foreground text-sm">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-destructive text-sm font-medium">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export { Field };
