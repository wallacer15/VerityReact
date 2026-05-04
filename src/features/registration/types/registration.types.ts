export interface Profession {
  id: string
  name: string
}

export interface RegistrationFormValues {
  nome: string
  dataNascimento: string
  cpf: string
  telefone: string
  email: string
  cep: string
  endereco: string
  bairro: string
  cidade: string
  estado: string
  empresa: string
  profissao: string
  salario: string
  tempoEmpresa: string
}

export const registrationDefaultValues: RegistrationFormValues = {
  nome: '',
  dataNascimento: '',
  cpf: '',
  telefone: '',
  email: '',
  cep: '',
  endereco: '',
  bairro: '',
  cidade: '',
  estado: '',
  empresa: '',
  profissao: '',
  salario: '',
  tempoEmpresa: '',
}

export const personalFieldNames = [
  'nome',
  'dataNascimento',
  'cpf',
  'telefone',
  'email',
] as const satisfies readonly (keyof RegistrationFormValues)[]

export const addressFieldNames = [
  'cep',
  'endereco',
  'bairro',
  'cidade',
  'estado',
] as const satisfies readonly (keyof RegistrationFormValues)[]

export const professionalFieldNames = [
  'empresa',
  'profissao',
  'salario',
  'tempoEmpresa',
] as const satisfies readonly (keyof RegistrationFormValues)[]
