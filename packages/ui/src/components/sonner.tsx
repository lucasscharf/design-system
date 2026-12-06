'use client';

// shadcn/ui (new-york, Tailwind v4). Alteração local: sem `next-themes`; o tema vem da prop
// `theme` (padrão `system`) e as cores vêm dos tokens. Use `toast` de `@aleatoriosolucoes/ui`.
import type * as React from 'react';
import { Toaster as Sonner, toast, type ToasterProps } from 'sonner';

function Toaster({ theme = 'system', ...props }: ToasterProps) {
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      position="top-center"
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--success-bg': 'var(--success-subtle)',
          '--success-text': 'var(--success-subtle-foreground)',
          '--error-bg': 'var(--destructive-subtle)',
          '--error-text': 'var(--destructive-subtle-foreground)',
          '--warning-bg': 'var(--warning-subtle)',
          '--warning-text': 'var(--warning-subtle-foreground)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
}

export { toast, Toaster };
