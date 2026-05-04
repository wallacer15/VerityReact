export interface ViaCepResponse {
  cep?: string
  logradouro?: string
  bairro?: string
  localidade?: string
  uf?: string
  erro?: boolean
}

export interface AddressLookup {
  logradouro: string
  bairro: string
  cidade: string
  estado: string
}

export async function lookupCep(cepDigits: string): Promise<AddressLookup> {
  const clean = cepDigits.replace(/\D/g, '')
  if (clean.length !== 8) {
    throw new Error('CEP inválido')
  }
  const res = await fetch(`https://viacep.com.br/ws/${clean}/json/`)
  if (!res.ok) {
    throw new Error('CEP não encontrado')
  }
  const data = (await res.json()) as ViaCepResponse
  if (data.erro) {
    throw new Error('CEP não encontrado')
  }
  return {
    logradouro: data.logradouro ?? '',
    bairro: data.bairro ?? '',
    cidade: data.localidade ?? '',
    estado: data.uf ?? '',
  }
}
