// Indicador de carregamento. `role="status"` com texto para leitor de tela; a animação para
// com `prefers-reduced-motion`.
import { Loader2Icon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

type SpinnerProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  /** Texto lido pelo leitor de tela. */
  label?: string;
};

function Spinner({ className, label = 'Carregando', ...props }: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      role="status"
      className={cn('inline-flex items-center justify-center', className)}
      {...props}
    >
      <Loader2Icon aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export { Spinner };
