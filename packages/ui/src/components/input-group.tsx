// shadcn/ui (InputGroup, Tailwind v4), versão enxuta. O grupo desenha a borda e o anel de foco;
// o `<input>` interno fica sem borda. Adornos: `InputGroupText` (ex.: "R$") e `InputGroupButton`.
import type * as React from 'react';

import { cn } from '../lib/utils.js';
import { Button } from './button.js';

function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        'border-input min-h-touch focus-within:border-ring focus-within:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-destructive/20 flex w-full min-w-0 items-center rounded-md border shadow-xs transition-[color,box-shadow] focus-within:ring-[3px] has-[:disabled]:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

/** Campo do grupo: sem borda nem sombra próprias. */
function InputGroupInput({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input-group-input"
      className={cn(
        'placeholder:text-muted-foreground min-h-touch w-full min-w-0 flex-1 rounded-md bg-transparent px-3 py-2 text-base outline-none disabled:cursor-not-allowed md:text-sm',
        className,
      )}
      {...props}
    />
  );
}

function InputGroupAddon({
  className,
  align = 'start',
  ...props
}: React.ComponentProps<'div'> & { align?: 'start' | 'end' }) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "text-muted-foreground flex shrink-0 items-center gap-2 text-sm [&_svg:not([class*='size-'])]:size-4",
        align === 'start' ? 'order-first pl-3' : 'order-last pr-1',
        className,
      )}
      {...props}
    />
  );
}

function InputGroupText({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="input-group-text" className={cn('text-sm', className)} {...props} />;
}

function InputGroupButton({
  className,
  variant = 'ghost',
  size = 'sm',
  type = 'button',
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="input-group-button"
      type={type}
      variant={variant}
      size={size}
      className={className}
      {...props}
    />
  );
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText };
