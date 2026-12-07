'use client';

// shadcn/ui (new-york, Tailwind v4). Alteração local: `Avatar` aceita `name` e `src`, e gera as
// iniciais do fallback e o rótulo acessível.
import { Avatar as AvatarPrimitive } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

/** Primeira letra do primeiro e do último nome, em maiúsculas. */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1] ?? '') : '';
  return `${first.charAt(0)}${last.charAt(0)}`.toLocaleUpperCase('pt-BR');
}

type AvatarProps = React.ComponentProps<typeof AvatarPrimitive.Root> & {
  /** Nome da pessoa: vira as iniciais do fallback e o rótulo acessível. */
  name?: string;
  /** Endereço da imagem; sem ele, ou se falhar, aparecem as iniciais. */
  src?: string;
};

function Avatar({ className, name, src, children, ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      role={name ? 'img' : undefined}
      aria-label={name}
      className={cn('relative flex size-10 shrink-0 overflow-hidden rounded-full', className)}
      {...props}
    >
      {src ? <AvatarImage src={src} alt="" /> : null}
      {name ? <AvatarFallback aria-hidden>{getInitials(name)}</AvatarFallback> : null}
      {children}
    </AvatarPrimitive.Root>
  );
}

function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('aspect-square size-full', className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'bg-muted text-muted-foreground flex size-full items-center justify-center rounded-full text-sm font-medium',
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarFallback, AvatarImage, getInitials };
