import { Briefcase, Building2, Clock, DollarSign, Loader2 } from 'lucide-react'
import { Controller, useFormContext } from 'react-hook-form'
import { FieldError } from '../../../shared/components/FieldError'
import { Input } from '../../../shared/components/Input'
import { Select } from '../../../shared/components/Select'
import { useProfessions } from '../hooks/useProfessions'
import type { RegistrationFormValues } from '../types/registration.types'
import { maskCurrencyBrl } from '../utils/masks'

export function ProfessionalStep() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<RegistrationFormValues>()
  const { professions, loading, error } = useProfessions()

  const options = professions.map((p) => ({ value: p.name, label: p.name }))

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Informações Profissionais</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Conte-nos sobre sua trajetória profissional
        </p>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      ) : null}

      <div>
        <Input
          id="empresa"
          label="Empresa"
          autoComplete="organization"
          placeholder="Nome da empresa"
          leftIcon={<Building2 className="h-4 w-4 shrink-0" aria-hidden />}
          error={errors.empresa?.message}
          aria-describedby={errors.empresa ? 'empresa-error' : undefined}
          {...register('empresa')}
        />
        <FieldError id="empresa-error" message={errors.empresa?.message} />
      </div>

      <div>
        <Select
          id="profissao"
          label="Profissão"
          options={options}
          placeholder="Selecione sua profissão"
          loading={loading}
          leftIcon={<Briefcase className="h-4 w-4 shrink-0" aria-hidden />}
          error={errors.profissao?.message}
          aria-describedby={errors.profissao ? 'profissao-error' : undefined}
          {...register('profissao')}
        />
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          {loading ? <Loader2 className="h-3 w-3 shrink-0 animate-spin" aria-hidden /> : null}
          <span>Carregado de serviço mockado</span>
        </p>
        <FieldError id="profissao-error" message={errors.profissao?.message} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Controller
            name="salario"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="salario"
                label="Salário"
                inputMode="numeric"
                autoComplete="off"
                placeholder="R$ 0,00"
                leftIcon={<DollarSign className="h-4 w-4 shrink-0" aria-hidden />}
                error={errors.salario?.message}
                aria-describedby={errors.salario ? 'salario-error' : undefined}
                onChange={(e) => field.onChange(maskCurrencyBrl(e.target.value))}
              />
            )}
          />
          <FieldError id="salario-error" message={errors.salario?.message} />
        </div>
        <div>
          <Input
            id="tempoEmpresa"
            label="Tempo de Empresa"
            autoComplete="off"
            placeholder="Ex: 2 anos e 6 meses"
            leftIcon={<Clock className="h-4 w-4 shrink-0" aria-hidden />}
            error={errors.tempoEmpresa?.message}
            aria-describedby={errors.tempoEmpresa ? 'tempoEmpresa-error' : undefined}
            {...register('tempoEmpresa')}
          />
          <FieldError id="tempoEmpresa-error" message={errors.tempoEmpresa?.message} />
        </div>
      </div>
    </div>
  )
}
