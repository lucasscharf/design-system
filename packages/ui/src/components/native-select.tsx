// Seleção nativa (`<select>`) com o visual do `Input`: no celular abre o seletor do sistema,
// que é o mais fácil para o usuário leigo, e funciona com qualquer leitor de tela.
import { ChevronDownIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

function NativeSelect({ className, children, ...props }: React.ComponentProps<'select'>) {
  return (
    <div className="relative w-full">
      <select
        data-slot="native-select"
        className={cn(
          'border-input bg-background min-h-touch w-full appearance-none rounded-md border py-2 pr-9 pl-3 text-base shadow-xs outline-none md:text-sm',
          'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
          'aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon
        className="text-muted-foreground pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
        aria-hidden
      />
    </div>
  );
}

export { NativeSelect };
