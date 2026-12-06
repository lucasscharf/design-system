// Caixa de seleção nativa com rótulo clicável e área de toque de 44 px.
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type CheckboxProps = Omit<React.ComponentProps<'input'>, 'type'> & {
  label: React.ReactNode;
  /** Texto de apoio abaixo do rótulo. */
  description?: React.ReactNode;
};

function Checkbox({ label, description, className, id, ...props }: CheckboxProps) {
  return (
    <label
      data-slot="checkbox"
      htmlFor={id}
      className={cn(
        'min-h-touch flex cursor-pointer items-start gap-3 py-2 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60',
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        className="accent-primary focus-visible:ring-ring/50 mt-0.5 size-5 shrink-0 rounded outline-none focus-visible:ring-[3px]"
        {...props}
      />
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">{label}</span>
        {description ? <span className="text-muted-foreground text-sm">{description}</span> : null}
      </span>
    </label>
  );
}

export { Checkbox };
