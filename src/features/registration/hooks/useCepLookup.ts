import { useEffect, useRef, useState } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { lookupCep } from '../../../shared/services/cep.service'
import type { RegistrationFormValues } from '../types/registration.types'
import { onlyDigits } from '../utils/masks'

export function useCepLookup() {
  const { setValue, clearErrors, setError } = useFormContext<RegistrationFormValues>()
  const cep = useWatch({ name: 'cep' })
  const [loading, setLoading] = useState(false)
  const requestSeq = useRef(0)

  useEffect(() => {
    const clean = onlyDigits(cep ?? '')
    if (clean.length !== 8) {
      queueMicrotask(() => {
        setLoading(false)
      })
      return
    }

    const timer = window.setTimeout(() => {
      const seq = ++requestSeq.current
      setLoading(true)
      clearErrors('cep')
      lookupCep(clean)
        .then((addr) => {
          if (requestSeq.current !== seq) return
          setValue('endereco', addr.logradouro, { shouldValidate: true, shouldDirty: true })
          setValue('bairro', addr.bairro, { shouldValidate: true, shouldDirty: true })
          setValue('cidade', addr.cidade, { shouldValidate: true, shouldDirty: true })
          setValue('estado', addr.estado, { shouldValidate: true, shouldDirty: true })
        })
        .catch(() => {
          if (requestSeq.current !== seq) return
          setError('cep', { type: 'manual', message: 'CEP não encontrado' })
        })
        .finally(() => {
          if (requestSeq.current !== seq) return
          setLoading(false)
        })
    }, 400)

    return () => {
      window.clearTimeout(timer)
    }
  }, [cep, setValue, setError, clearErrors])

  return { cepLoading: loading }
}
