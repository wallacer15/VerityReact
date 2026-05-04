import { z } from 'zod'
import { onlyDigits, parseCurrencyToNumber } from '../utils/masks'
import { isValidBrBirthDate, isValidCpf, parseBrDate } from '../utils/validators'

export const registrationSchema = z.object({
  nome: z.string().min(3, 'Informe seu nome completo'),
  dataNascimento: z
    .string()
    .min(1, 'Data de nascimento inválida')
    .refine((v) => parseBrDate(v) !== null && isValidBrBirthDate(v), {
      message: 'Data de nascimento inválida',
    }),
  cpf: z.string().min(1, 'CPF inválido').refine(isValidCpf, { message: 'CPF inválido' }),
  telefone: z
    .string()
    .min(1, 'Telefone inválido')
    .refine(
      (v) => {
        const d = onlyDigits(v)
        return d.length >= 10 && d.length <= 11
      },
      { message: 'Telefone inválido' },
    ),
  email: z.string().min(1, 'Informe um email válido').email('Informe um email válido'),
  cep: z
    .string()
    .min(1, 'CEP inválido')
    .refine((v) => onlyDigits(v).length === 8, { message: 'CEP inválido' }),
  endereco: z.string().min(1, 'Informe o endereço'),
  bairro: z.string().min(1, 'Informe o bairro'),
  cidade: z.string().min(1, 'Informe a cidade'),
  estado: z.string().min(1, 'Informe o estado'),
  empresa: z.string().min(1, 'Informe a empresa'),
  profissao: z.string().min(1, 'Informe sua profissão'),
  salario: z
    .string()
    .min(1, 'Informe o salário')
    .refine(
      (v) => {
        const n = parseCurrencyToNumber(v)
        return n !== null && n > 0
      },
      { message: 'O salário deve ser maior que zero' },
    ),
  tempoEmpresa: z.string().min(1, 'Informe o tempo de empresa'),
})

export type RegistrationSchemaValues = z.infer<typeof registrationSchema>
