import { Briefcase, CircleCheck, Download, MapPin, User } from 'lucide-react'
import { useFormContext, useWatch } from 'react-hook-form'
import { Button } from '../../../shared/components/Button'
import { exportRegistration } from '../../../shared/services/pdf.service'
import type { RegistrationFormValues } from '../types/registration.types'

type SummaryRow = { label: string; value: string }

type SummarySection = {
  title: string
  icon: typeof User
  rows: SummaryRow[]
}

export function SummaryStep() {
  const { control } = useFormContext<RegistrationFormValues>()
  const v = useWatch({ control }) as RegistrationFormValues

  const sections: SummarySection[] = [
    {
      title: 'Dados Pessoais',
      icon: User,
      rows: [
        { label: 'Nome Completo', value: v.nome ?? '' },
        { label: 'Data de Nascimento', value: v.dataNascimento ?? '' },
        { label: 'CPF', value: v.cpf ?? '' },
        { label: 'Telefone', value: v.telefone ?? '' },
        { label: 'Email', value: v.email ?? '' },
      ],
    },
    {
      title: 'Informações Residenciais',
      icon: MapPin,
      rows: [
        { label: 'CEP', value: v.cep ?? '' },
        { label: 'Endereço', value: v.endereco ?? '' },
        { label: 'Bairro', value: v.bairro ?? '' },
        { label: 'Cidade', value: v.cidade ?? '' },
        { label: 'Estado', value: v.estado ?? '' },
      ],
    },
    {
      title: 'Informações Profissionais',
      icon: Briefcase,
      rows: [
        { label: 'Empresa', value: v.empresa ?? '' },
        { label: 'Profissão', value: v.profissao ?? '' },
        { label: 'Salário', value: v.salario ?? '' },
        { label: 'Tempo de Empresa', value: v.tempoEmpresa || '—' },
      ],
    },
  ]

  function exportPdf() {
    exportRegistration(v)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
          <CircleCheck className="h-5 w-5" aria-hidden strokeWidth={2} />
        </span>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Resumo do Cadastro</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Revise seus dados antes de finalizar e exportar
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((section) => {
          const SectionIcon = section.icon
          return (
            <section
              key={section.title}
              className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <header className="flex items-center gap-2 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                <span className="text-brand-500">
                  <SectionIcon className="h-4 w-4" aria-hidden strokeWidth={2} />
                </span>
                <span>{section.title}</span>
              </header>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                {section.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                  >
                    <dt className="text-slate-500 dark:text-slate-400">{row.label}</dt>
                    <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                      {row.value || '—'}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )
        })}
      </div>

      <Button type="button" variant="primary" onClick={exportPdf} leftIcon={<Download className="h-4 w-4" aria-hidden />}>
        <span>Exportar para PDF</span>
      </Button>
    </div>
  )
}
