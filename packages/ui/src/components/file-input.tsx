'use client';

// Escolha de arquivo (foto do comprovante, planilha) com botão grande e nome do arquivo escolhido.
// No celular, `capture` permite abrir a câmera direto.
import { PaperclipIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '../lib/utils.js';

export type FileInputProps = Omit<React.ComponentProps<'input'>, 'type' | 'value' | 'onChange'> & {
  /** Texto do botão. */
  buttonLabel?: string;
  onFileChange: (file: File | null) => void;
  /** Arquivo atual, para exibir o nome. */
  file?: File | null;
};

function FileInput({
  buttonLabel = 'Escolher arquivo',
  onFileChange,
  file,
  className,
  id,
  ...props
}: FileInputProps) {
  const generated = React.useId();
  const inputId = id ?? generated;
  return (
    <div
      data-slot="file-input"
      className={cn('flex flex-col gap-2 sm:flex-row sm:items-center', className)}
    >
      <label
        htmlFor={inputId}
        className="border-input bg-background hover:bg-accent focus-within:ring-ring/50 min-h-touch inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 text-sm font-medium focus-within:ring-[3px]"
      >
        <PaperclipIcon className="size-4" aria-hidden />
        {buttonLabel}
        <input
          id={inputId}
          type="file"
          className="sr-only"
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
          {...props}
        />
      </label>
      <span className="text-muted-foreground truncate text-sm" aria-live="polite">
        {file ? file.name : 'Nenhum arquivo escolhido'}
      </span>
    </div>
  );
}

export { FileInput };
