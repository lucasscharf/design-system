// shadcn/ui (new-york, Tailwind v4). Alterações locais: rótulos em português ("Anterior",
// "Próxima", "Paginação"), estado `disabled`, itens com altura mínima de toque (44 px) e
// `PaginationLink` como botão quando não há `href`.
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../lib/utils.js';
import { buttonVariants } from './button.js';

function Pagination({
  className,
  'aria-label': ariaLabel = 'Paginação',
  ...props
}: React.ComponentProps<'nav'>) {
  return (
    <nav
      aria-label={ariaLabel}
      data-slot="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn('flex flex-row flex-wrap items-center gap-1', className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkOwnProps = {
  isActive?: boolean;
  /** Não navega e é anunciado como indisponível. */
  disabled?: boolean;
  size?: 'default' | 'icon';
};

/** Com `href` é um link; sem `href` (paginação controlada por estado) é um botão. */
type PaginationLinkProps = PaginationLinkOwnProps &
  (
    | (Omit<React.ComponentProps<'a'>, 'href'> & { href: string })
    | (Omit<React.ComponentProps<'button'>, 'disabled'> & { href?: undefined })
  );

function PaginationLink({
  className,
  isActive,
  disabled,
  size = 'icon',
  ...props
}: PaginationLinkProps) {
  const shared = {
    'aria-current': isActive ? ('page' as const) : undefined,
    'data-slot': 'pagination-link',
    'data-active': isActive,
    className: cn(
      buttonVariants({ variant: isActive ? 'outline' : 'ghost', size }),
      'cursor-pointer',
      disabled && 'pointer-events-none opacity-50',
      className,
    ),
  };

  if (props.href === undefined) {
    return <button type="button" disabled={disabled} {...shared} {...props} />;
  }

  const { href, onClick, ...anchorProps } = props;
  return (
    <a
      href={href}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      onClick={disabled ? (event) => event.preventDefault() : onClick}
      {...shared}
      {...anchorProps}
    />
  );
}

function PaginationPrevious({ className, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Ir para a página anterior"
      size="default"
      className={cn('gap-1 px-2.5 sm:pl-2.5', className)}
      {...props}
    >
      <ChevronLeftIcon aria-hidden />
      <span className="hidden sm:block">Anterior</span>
    </PaginationLink>
  );
}

function PaginationNext({ className, ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Ir para a próxima página"
      size="default"
      className={cn('gap-1 px-2.5 sm:pr-2.5', className)}
      {...props}
    >
      <span className="hidden sm:block">Próxima</span>
      <ChevronRightIcon aria-hidden />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontalIcon aria-hidden className="size-4" />
      <span className="sr-only">Mais páginas</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
