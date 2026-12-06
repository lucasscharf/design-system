// Logo principal do produto. A marca (ícone ou SVG) e o nome são o que muda de um produto para
// outro; tamanho, cantos e cor de fundo vêm dos tokens, para todos os produtos ficarem iguais.
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type BrandLogoProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  /** Marca do produto: um ícone do Lucide ou um SVG próprio. */
  mark: React.ReactNode;
  /** Nome do produto. */
  name: string;
  /** `md` para cabeçalhos; `lg` para telas de entrada. */
  size?: 'md' | 'lg';
  /** Mostra só a marca (barras estreitas). O nome continua disponível para leitores de tela. */
  markOnly?: boolean;
};

function BrandLogo({
  mark,
  name,
  size = 'md',
  markOnly = false,
  className,
  ...props
}: BrandLogoProps) {
  return (
    <span
      data-slot="brand-logo"
      data-size={size}
      className={cn(
        'inline-flex items-center font-semibold',
        size === 'lg' ? 'gap-3 text-xl' : 'gap-2',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          'bg-primary text-primary-foreground flex shrink-0 items-center justify-center rounded-lg',
          size === 'lg'
            ? "size-11 [&_svg:not([class*='size-'])]:size-6"
            : "size-9 [&_svg:not([class*='size-'])]:size-5",
        )}
      >
        {mark}
      </span>
      <span className={cn(markOnly && 'sr-only')}>{name}</span>
    </span>
  );
}

export { BrandLogo };
