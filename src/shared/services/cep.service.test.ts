import { describe, expect, it } from 'vitest'
import { lookupCep } from './cep.service'

describe('cep.service', () => {
  it('retorna endereço mapeado quando ViaCEP ok', async () => {
    const r = await lookupCep('01001000')
    expect(r.cidade).toBe('São Paulo')
    expect(r.estado).toBe('SP')
  })

  it('lança quando CEP tem tamanho inválido', async () => {
    await expect(lookupCep('123')).rejects.toThrow('CEP inválido')
  })

  it('lança quando ViaCEP retorna erro', async () => {
    await expect(lookupCep('99999999')).rejects.toThrow('CEP não encontrado')
  })
})
