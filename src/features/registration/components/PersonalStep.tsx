import { Calendar, CreditCard, Mail, Phone, User } from 'lucide-react'
import { Controller, useFormContext } from 'react-hook-form'
import { FieldError } from '../../../shared/components/FieldError'
import { Input } from '../../../shared/components/Input'
import type { RegistrationFormValues } from '../types/registration.types'
import { maskCpf, maskDateBr, maskPhoneBr } from '../utils/masks'

export function PersonalStep() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<RegistrationFormValues>()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dados Pessoais</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Preencha suas informações pessoais para começar
        </p>
      </div>

      <div>
        <Input
          id="nome"
          label="Nome Completo"
          autoComplete="name"
          placeholder="João da Silva"
          leftIcon={<User className="h-4 w-4 shrink-0" aria-hidden />}
          error={errors.nome?.message}
          aria-describedby={errors.nome ? 'nome-error' : undefined}
          {...register('nome')}
        />
        <FieldError id="nome-error" message={errors.nome?.message} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Controller
            name="dataNascimento"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="dataNascimento"
                label="Data de Nascimento"
                placeholder="DD/MM/AAAA"
                inputMode="numeric"
                autoComplete="bday"
                leftIcon={<Calendar className="h-4 w-4 shrink-0" aria-hidden />}
                error={errors.dataNascimento?.message}
                aria-describedby={errors.dataNascimento ? 'dataNascimento-error' : undefined}
                onChange={(e) => field.onChange(maskDateBr(e.target.value))}
              />
            )}
          />
          <FieldError id="dataNascimento-error" message={errors.dataNascimento?.message} />
        </div>
        <div>
          <Controller
            name="cpf"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="cpf"
                label="CPF"
                inputMode="numeric"
                autoComplete="off"
                placeholder="000.000.000-00"
                leftIcon={<CreditCard className="h-4 w-4 shrink-0" aria-hidden />}
                error={errors.cpf?.message}
                aria-describedby={errors.cpf ? 'cpf-error' : undefined}
                onChange={(e) => field.onChange(maskCpf(e.target.value))}
              />
            )}
          />
          <FieldError id="cpf-error" message={errors.cpf?.message} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <Controller
            name="telefone"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="telefone"
                label="Telefone"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="(00) 00000-0000"
                leftIcon={<Phone className="h-4 w-4 shrink-0" aria-hidden />}
                error={errors.telefone?.message}
                aria-describedby={errors.telefone ? 'telefone-error' : undefined}
                onChange={(e) => field.onChange(maskPhoneBr(e.target.value))}
              />
            )}
          />
          <FieldError id="telefone-error" message={errors.telefone?.message} />
        </div>
        <div>
          <Input
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="exemplo@email.com"
            leftIcon={<Mail className="h-4 w-4 shrink-0" aria-hidden />}
            error={errors.email?.message}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </div>
    </div>
  )
}
