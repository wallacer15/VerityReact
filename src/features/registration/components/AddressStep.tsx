import { Building2, Home, Loader2, MapPin, Search } from 'lucide-react'
import clsx from 'clsx'
import { Controller, useFormContext } from 'react-hook-form'
import { FieldError } from '../../../shared/components/FieldError'
import { Input } from '../../../shared/components/Input'
import { Select } from '../../../shared/components/Select'
import { useCepLookup } from '../hooks/useCepLookup'
import type { RegistrationFormValues } from '../types/registration.types'
import { ESTADOS } from '../utils/estados'
import { maskCep } from '../utils/masks'

const estadoOptions = ESTADOS.map((e) => ({
  value: e.uf,
  label: `${e.uf} - ${e.nome}`,
}))

export function AddressStep() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext<RegistrationFormValues>()
  const { cepLoading } = useCepLookup()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Informações Residenciais</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Digite o CEP para preenchimento automático dos campos
        </p>
      </div>

      <div>
        <label htmlFor="cep" className="input-label">
          CEP
        </label>
        <div className={clsx('input-base max-w-xs', errors.cep?.message && 'invalid')}>
          <span className="text-brand-500">
            {cepLoading ? (
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden />
            ) : (
              <Search className="h-4 w-4 shrink-0" aria-hidden />
            )}
          </span>
          <Controller
            name="cep"
            control={control}
            render={({ field }) => (
              <input
                {...field}
                id="cep"
                type="text"
                placeholder="00000-000"
                inputMode="numeric"
                autoComplete="postal-code"
                aria-invalid={errors.cep ? true : undefined}
                aria-describedby={errors.cep ? 'cep-error' : undefined}
                onChange={(e) => field.onChange(maskCep(e.target.value))}
              />
            )}
          />
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Search className="h-3 w-3 shrink-0" aria-hidden />
          <span>Busca automática ao preencher</span>
        </p>
        <FieldError id="cep-error" message={errors.cep?.message} />
      </div>

      <div>
        <Input
          id="endereco"
          label="Endereço"
          autoComplete="street-address"
          placeholder="Rua das Flores, 123"
          leftIcon={<Home className="h-4 w-4 shrink-0" aria-hidden />}
          error={errors.endereco?.message}
          aria-describedby={errors.endereco ? 'endereco-error' : undefined}
          {...register('endereco')}
        />
        <FieldError id="endereco-error" message={errors.endereco?.message} />
      </div>

      <div>
        <Input
          id="bairro"
          label="Bairro"
          autoComplete="address-level3"
          placeholder="Centro"
          leftIcon={<MapPin className="h-4 w-4 shrink-0" aria-hidden />}
          error={errors.bairro?.message}
          aria-describedby={errors.bairro ? 'bairro-error' : undefined}
          {...register('bairro')}
        />
        <FieldError id="bairro-error" message={errors.bairro?.message} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_180px]">
        <div>
          <Input
            id="cidade"
            label="Cidade"
            autoComplete="address-level2"
            placeholder="São Paulo"
            leftIcon={<Building2 className="h-4 w-4 shrink-0" aria-hidden />}
            error={errors.cidade?.message}
            aria-describedby={errors.cidade ? 'cidade-error' : undefined}
            {...register('cidade')}
          />
          <FieldError id="cidade-error" message={errors.cidade?.message} />
        </div>
        <div>
          <Select
            id="estado"
            label="Estado"
            options={estadoOptions}
            placeholder="UF"
            error={errors.estado?.message}
            aria-describedby={errors.estado ? 'estado-error' : undefined}
            autoComplete="address-level1"
            {...register('estado')}
          />
          <FieldError id="estado-error" message={errors.estado?.message} />
        </div>
      </div>
    </div>
  )
}
