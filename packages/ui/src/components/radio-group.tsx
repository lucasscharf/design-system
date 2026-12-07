'use client';

// shadcn/ui (new-york, Tailwind v4). Alteração local: `RadioGroupItem` aceita `label` e
// `description` e tem área de toque de 44 px, como o `Checkbox`.
import { CircleIcon } from 'lucide-react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import * as React from 'react';

import { cn } from '../lib/utils.js';

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn('grid gap-1', className)}
      {...props}
    />
  );
}

type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  label?: React.ReactNode;
  /** Texto de apoio abaixo do rótulo. */
  description?: React.ReactNode;
};

function RadioGroupItem({ className, label, description, id, ...props }: RadioGroupItemProps) {
  const generatedId = React.useId();
  const itemId = id ?? generatedId;
  const item = (
    <RadioGroupPrimitive.Item
      id={itemId}
      data-slot="radio-group-item"
      className={cn(
        'border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive aspect-square size-5 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
  if (label === undefined) return item;
  return (
    <div className="min-h-touch flex items-start gap-3 py-2">
      {item}
      <label htmlFor={itemId} className="flex cursor-pointer flex-col gap-0.5">
        <span className="text-sm font-medium">{label}</span>
        {description ? <span className="text-muted-foreground text-sm">{description}</span> : null}
      </label>
    </div>
  );
}

export { RadioGroup, RadioGroupItem };
