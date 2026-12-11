'use client';

// Abas que navegam entre telas de uma mesma área (links reais, o voltar do navegador funciona).
// Para alternar painéis na mesma tela, use `Tabs`. O item ativo leva `aria-current="page"`.
import { Slot } from 'radix-ui';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

function TabNav({ className, children, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      data-slot="tab-nav"
      className={cn('-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0', className)}
      {...props}
    >
      <ul className="border-border flex min-w-max gap-1 border-b">{children}</ul>
    </nav>
  );
}

type TabNavItemProps = React.ComponentProps<'a'> & {
  active?: boolean;
  /** Usa o filho como link (ex.: o `Link` do roteador do app), repassando classes e ARIA. */
  asChild?: boolean;
};

function TabNavItem({ active = false, asChild = false, className, ...props }: TabNavItemProps) {
  const Comp = asChild ? Slot.Root : 'a';
  return (
    <li>
      <Comp
        data-slot="tab-nav-item"
        aria-current={active ? 'page' : undefined}
        className={cn(
          'text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 -mb-px min-h-touch flex items-center border-b-2 border-transparent px-3 text-sm font-medium outline-none focus-visible:ring-inset focus-visible:ring-[3px]',
          'aria-[current=page]:border-primary aria-[current=page]:text-foreground',
          className,
        )}
        {...props}
      />
    </li>
  );
}

export { TabNav, TabNavItem };
