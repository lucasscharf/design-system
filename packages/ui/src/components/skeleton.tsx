// shadcn/ui (new-york, Tailwind v4). Alteração local: fundo `bg-muted` em vez de `bg-accent`.
import type * as React from 'react';

import { cn } from '../lib/utils.js';

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn('bg-muted animate-pulse rounded-md', className)}
      {...props}
    />
  );
}

export { Skeleton };
