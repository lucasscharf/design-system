'use client';

// Confirmação com motivo obrigatório (reprovar, cancelar, estornar), com mínimo, máximo e contador.
// O texto é zerado ao fechar (no `onOpenChange`), e não ao desmontar, para não cortar a animação de saída.
// `destructive` vem ligado: reprovar, cancelar e estornar são ações destrutivas; passe `false` se não for.
import * as React from 'react';

import { ConfirmDialog, type ConfirmDialogProps } from './confirm-dialog.js';
import { Field } from './field.js';
import { Textarea } from './textarea.js';

export type ReasonDialogProps = Omit<
  ConfirmDialogProps,
  'onConfirm' | 'confirmDisabled' | 'children'
> & {
  /** Rótulo do campo de motivo. */
  label?: string;
  /** Mínimo de caracteres, contados sem espaços nas pontas. Padrão: 3. */
  minLength?: number;
  /** Máximo de caracteres. Padrão: 500. */
  maxLength?: number;
  /** Erro vindo do servidor, mostrado abaixo do campo. */
  error?: React.ReactNode;
  /** Recebe o motivo já sem espaços nas pontas. */
  onConfirm: (reason: string) => void;
};

function ReasonDialog({
  label = 'Motivo',
  minLength = 3,
  maxLength = 500,
  error,
  destructive = true,
  onConfirm,
  onOpenChange,
  ...dialog
}: ReasonDialogProps) {
  const [text, setText] = React.useState('');
  const reason = text.trim();
  const missing = minLength - reason.length;
  return (
    <ConfirmDialog
      {...dialog}
      destructive={destructive}
      confirmDisabled={missing > 0}
      onOpenChange={(open) => {
        if (!open) setText('');
        onOpenChange(open);
      }}
      onConfirm={() => onConfirm(reason)}
    >
      <Field
        label={label}
        required
        error={error}
        hint={
          <span>
            <span aria-hidden="true">
              {text.length}/{maxLength}
            </span>
            <span className="sr-only">
              {text.length} de {maxLength} caracteres.
            </span>{' '}
            {missing > 0
              ? `Escreva pelo menos ${minLength} caracteres (faltam ${missing}).`
              : 'Motivo suficiente.'}
          </span>
        }
      >
        <Textarea value={text} maxLength={maxLength} onChange={(e) => setText(e.target.value)} />
      </Field>
    </ConfirmDialog>
  );
}

export { ReasonDialog };
