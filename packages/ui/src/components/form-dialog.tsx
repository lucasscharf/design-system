'use client';

// Janela de formulário: título, tamanho e fechamento controlado. Clicar fora não fecha, para não perder o que foi digitado.
// Rola por dentro quando o formulário passa da altura da tela, para o rodapé com os botões continuar ao alcance.
import type * as React from 'react';

import { cn } from '../lib/utils.js';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog.js';

const SIZES = {
  md: undefined,
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
} as const;

export type FormDialogProps = {
  /** Aberta por padrão; passe `false` para fechar sem desmontar. */
  open?: boolean;
  title: React.ReactNode;
  size?: keyof typeof SIZES;
  onClose: () => void;
  /** Normalmente um `<form>` com os campos e um `DialogFooter`. */
  children: React.ReactNode;
};

function FormDialog({ open = true, title, size = 'md', onClose, children }: FormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        className={cn('max-h-[calc(100dvh-2rem)] overflow-y-auto', SIZES[size])}
        aria-describedby={undefined}
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

export { FormDialog };
