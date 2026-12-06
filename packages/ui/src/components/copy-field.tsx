'use client';

// Campo somente leitura com botão "Copiar" (Pix copia e cola, linha digitável, link de convite).
import { CheckIcon, CopyIcon } from 'lucide-react';
import * as React from 'react';

import { Button } from './button.js';
import { cn } from '../lib/utils.js';

export type CopyFieldProps = {
  label: string;
  value: string;
  /** Texto do botão. Padrão: "Copiar". */
  copyLabel?: string;
  /** Chamado depois de copiar (por exemplo, para mostrar um toast). */
  onCopied?: () => void;
  className?: string;
};

function CopyField({ label, value, copyLabel = 'Copiar', onCopied, className }: CopyFieldProps) {
  const id = React.useId();
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Sem permissão de área de transferência: o usuário ainda pode selecionar o texto.
    }
    setCopied(true);
    onCopied?.();
  };

  return (
    <div data-slot="copy-field" className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <textarea
          id={id}
          readOnly
          rows={2}
          value={value}
          onFocus={(event) => event.currentTarget.select()}
          className="border-input bg-muted min-h-touch w-full resize-none rounded-md border px-3 py-2 font-mono text-sm break-all"
        />
        <Button type="button" variant="outline" onClick={copy} className="sm:self-start">
          {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
          {copied ? 'Copiado' : copyLabel}
        </Button>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copiado` : ''}
      </span>
    </div>
  );
}

export { CopyField };
