// Selo genérico de situação (rascunho, publicado, aprovado, convite pendente...), com ícone por
// tom para não depender só da cor.
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  CircleDotIcon,
  ClockIcon,
  XCircleIcon,
} from 'lucide-react';
import type * as React from 'react';

import { Badge } from './badge.js';

export type SituationTone = 'success' | 'warning' | 'danger' | 'muted' | 'info';

const toneMeta: Record<
  SituationTone,
  {
    variant: 'success' | 'warning' | 'danger' | 'muted' | 'outline';
    Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  }
> = {
  success: { variant: 'success', Icon: CheckCircle2Icon },
  warning: { variant: 'warning', Icon: ClockIcon },
  danger: { variant: 'danger', Icon: AlertTriangleIcon },
  muted: { variant: 'muted', Icon: XCircleIcon },
  info: { variant: 'outline', Icon: CircleDotIcon },
};

export type SituationBadgeProps = Omit<
  React.ComponentProps<typeof Badge>,
  'variant' | 'children'
> & {
  tone: SituationTone;
  label: string;
};

function SituationBadge({ tone, label, ...props }: SituationBadgeProps) {
  const meta = toneMeta[tone];
  return (
    <Badge variant={meta.variant} data-tone={tone} {...props}>
      <meta.Icon aria-hidden />
      {label}
    </Badge>
  );
}

export { SituationBadge };
