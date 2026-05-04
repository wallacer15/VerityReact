import { Check } from 'lucide-react'
import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'

export type StepDefinition = {
  label: string
  icon: LucideIcon
}

type StepperProps = {
  steps: StepDefinition[]
  currentStep: number
  completedSteps: ReadonlySet<number>
}

export function Stepper({ steps, currentStep, completedSteps }: StepperProps) {
  function isCompleted(index: number): boolean {
    return completedSteps.has(index)
  }

  return (
    <ol className="flex items-start justify-between gap-2" aria-label="Progresso do cadastro">
      {steps.map((step, i) => {
        const Icon = step.icon
        return (
          <li
            key={step.label}
            className="flex flex-1 flex-col items-center gap-2 text-center"
            aria-current={i === currentStep ? 'step' : undefined}
          >
            <div className="relative flex w-full items-center">
              {i > 0 ? (
                <span
                  className={clsx(
                    'absolute right-1/2 top-1/2 h-px w-full -translate-y-1/2',
                    isCompleted(i - 1) || isCompleted(i) ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700',
                  )}
                  aria-hidden
                />
              ) : null}
              <div
                className={clsx(
                  'relative z-10 mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 transition',
                  isCompleted(i) && 'border-brand-600 bg-brand-600 text-white',
                  !isCompleted(i) && (i === currentStep ? 'border-brand-600' : 'border-slate-200 dark:border-slate-700'),
                  !isCompleted(i) && i === currentStep && 'bg-white text-brand-600 dark:bg-slate-900',
                  !isCompleted(i) && i !== currentStep && 'border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900',
                  i === currentStep && !isCompleted(i) && 'ring-4 ring-brand-100 dark:ring-brand-900',
                )}
              >
                {isCompleted(i) ? (
                  <Check className="h-5 w-5" aria-hidden strokeWidth={2.5} />
                ) : (
                  <Icon className="h-5 w-5" aria-hidden strokeWidth={2} />
                )}
              </div>
            </div>
            <span
              className={clsx(
                'text-xs font-medium sm:text-sm',
                i === currentStep && 'text-brand-700 dark:text-brand-300',
                isCompleted(i) && i !== currentStep && 'text-slate-700 dark:text-slate-300',
                !isCompleted(i) && i !== currentStep && 'text-slate-400 dark:text-slate-500',
              )}
            >
              {step.label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
