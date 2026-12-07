// Passos horizontais de um fluxo (cadastro, matrícula). Lista ordenada: o passo atual leva
// `aria-current="step"` e o estado de cada passo também é dito por texto, não só por cor.
import { CheckIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../lib/utils.js';

type StepperStep = {
  label: React.ReactNode;
  /** Texto de apoio abaixo do rótulo. */
  description?: React.ReactNode;
};

type StepperProps = Omit<React.ComponentProps<'ol'>, 'children'> & {
  steps: StepperStep[];
  /** Índice (a partir de 0) do passo atual; os anteriores contam como concluídos. */
  currentStep: number;
};

type StepStatus = 'complete' | 'current' | 'pending';

const STATUS_LABEL: Record<StepStatus, string> = {
  complete: 'concluído',
  current: 'atual',
  pending: 'pendente',
};

function statusOf(index: number, currentStep: number): StepStatus {
  if (index < currentStep) return 'complete';
  return index === currentStep ? 'current' : 'pending';
}

function Stepper({ steps, currentStep, className, ...props }: StepperProps) {
  return (
    <ol
      data-slot="stepper"
      aria-label="Etapas"
      className={cn('flex w-full items-start gap-2', className)}
      {...props}
    >
      {steps.map((step, index) => {
        const status = statusOf(index, currentStep);
        return (
          <li
            // A lista é fixa durante o fluxo e não tem identificador próprio.
            key={index}
            data-slot="stepper-step"
            data-status={status}
            aria-current={status === 'current' ? 'step' : undefined}
            className="flex min-w-0 flex-1 flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium',
                  status === 'complete' && 'bg-primary text-primary-foreground border-primary',
                  status === 'current' && 'border-primary text-primary bg-background border-2',
                  status === 'pending' && 'border-input text-muted-foreground bg-background',
                )}
              >
                {status === 'complete' ? <CheckIcon className="size-4" /> : index + 1}
              </span>
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className={cn(
                    'h-0.5 flex-1 rounded-full',
                    status === 'complete' ? 'bg-primary' : 'bg-border',
                  )}
                />
              ) : null}
            </div>
            <div className="flex flex-col gap-0.5">
              <span
                className={cn(
                  'text-sm font-medium',
                  status === 'pending' && 'text-muted-foreground',
                )}
              >
                {step.label}
                <span className="sr-only"> ({STATUS_LABEL[status]})</span>
              </span>
              {step.description ? (
                <span className="text-muted-foreground text-xs">{step.description}</span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export { Stepper };
export type { StepperProps, StepperStep };
