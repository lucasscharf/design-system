// Mensagem em destaque (informação, sucesso, atenção ou erro), com ícone além da cor.
import { AlertTriangleIcon, CheckCircle2Icon, InfoIcon, XCircleIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const toneClass: Record<AlertTone, string> = {
  info: 'bg-muted text-foreground border-border',
  success: 'bg-success-subtle text-success-subtle-foreground border-transparent',
  warning: 'bg-warning-subtle text-warning-subtle-foreground border-transparent',
  danger: 'bg-destructive-subtle text-destructive-subtle-foreground border-transparent',
};

const toneIcon: Record<
  AlertTone,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  info: InfoIcon,
  success: CheckCircle2Icon,
  warning: AlertTriangleIcon,
  danger: XCircleIcon,
};

export type AlertProps = Omit<React.ComponentProps<'div'>, 'title'> & {
  tone?: AlertTone;
  title?: React.ReactNode;
  /** Ação ao lado do texto (por exemplo, "Tentar de novo"). */
  action?: React.ReactNode;
};

function Alert({ tone = 'info', title, action, className, children, role, ...props }: AlertProps) {
  const Icon = toneIcon[tone];
  return (
    <div
      data-slot="alert"
      data-tone={tone}
      role={role ?? (tone === 'danger' ? 'alert' : 'status')}
      className={cn(
        'flex flex-col gap-3 rounded-lg border p-4 text-sm sm:flex-row sm:items-start',
        toneClass[tone],
        className,
      )}
      {...props}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        {children ? <div>{children}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export { Alert };
