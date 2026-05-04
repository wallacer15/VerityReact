import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Briefcase, FileText, MapPin, User } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Button } from '../../shared/components/Button'
import { ThemeToggle } from '../../shared/components/ThemeToggle'
import { AddressStep } from './components/AddressStep'
import { PersonalStep } from './components/PersonalStep'
import { ProfessionalStep } from './components/ProfessionalStep'
import { Stepper, type StepDefinition } from './components/Stepper'
import { SummaryStep } from './components/SummaryStep'
import { registrationSchema } from './schemas/registrationSchema'
import {
  addressFieldNames,
  personalFieldNames,
  professionalFieldNames,
  registrationDefaultValues,
  type RegistrationFormValues,
} from './types/registration.types'

const STEPS: StepDefinition[] = [
  { label: 'Dados Pessoais', icon: User },
  { label: 'Endereço', icon: MapPin },
  { label: 'Profissional', icon: Briefcase },
  { label: 'Resumo', icon: FileText },
]

const STEP_FIELD_GROUPS: (keyof RegistrationFormValues)[][] = [
  [...personalFieldNames],
  [...addressFieldNames],
  [...professionalFieldNames],
]

export function RegistrationPage() {
  const [step, setStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<ReadonlySet<number>>(() => new Set())
  const methods = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: registrationDefaultValues,
    mode: 'onTouched',
  })

  async function goNext() {
    if (step <= 2) {
      const fields = STEP_FIELD_GROUPS[step]
      const ok = await methods.trigger(fields, { shouldFocus: true })
      if (!ok) return
      setCompletedSteps((prev) => new Set([...prev, step]))
    }
    setStep((s) => Math.min(s + 1, 3))
  }

  async function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (step >= 3) return
    await goNext()
  }

  function goPrev() {
    setStep((s) => {
      const newS = Math.max(s - 1, 0)
      setCompletedSteps((prev) => {
        const next = new Set<number>()
        prev.forEach((x) => {
          if (x < newS) next.add(x)
        })
        return next
      })
      return newS
    })
  }

  function handleReset() {
    methods.reset(registrationDefaultValues)
    setStep(0)
    setCompletedSteps(new Set())
  }

  const nextLabel = step === 2 ? 'Ver Resumo' : 'Próximo'

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen">
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
                <FileText className="h-5 w-5" aria-hidden strokeWidth={2} />
              </span>
              <div className="leading-tight">
                <h1 className="text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
                  Cadastro Multi-Etapas
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Desafio Técnico Front-End</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300 sm:inline">
                Etapa {step + 1} de 4
              </span>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
          <form className="card p-6 sm:p-8" noValidate onSubmit={(e) => void handleFormSubmit(e)}>
            <Stepper steps={STEPS} currentStep={step} completedSteps={completedSteps} />

            <div className="mt-8">
              {step === 0 ? <PersonalStep /> : null}
              {step === 1 ? <AddressStep /> : null}
              {step === 2 ? <ProfessionalStep /> : null}
              {step === 3 ? <SummaryStep /> : null}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div className="flex items-center gap-3">
                {step > 0 ? (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={goPrev}
                    leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden />}
                  >
                    Voltar
                  </Button>
                ) : null}
                <div className="ml-auto flex items-center gap-3">
                  {step < 3 ? (
                    <Button
                      type="submit"
                      variant="primary"
                      rightIcon={<ArrowRight className="h-4 w-4" aria-hidden />}
                    >
                      <span>{nextLabel}</span>
                    </Button>
                  ) : (
                    <Button type="button" variant="success" onClick={handleReset}>
                      <span>Novo Cadastro</span>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-600">
            React + TypeScript + Vite + Tailwind CSS + MSW
          </p>
        </main>
      </div>
    </FormProvider>
  )
}
