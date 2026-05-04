import { describe, expect, it } from 'vitest'
import { isValidBrBirthDate, isValidCpf, parseBrDate } from './validators'

describe('validators', () => {
  it('rejeita CPF inválido', () => {
    expect(isValidCpf('111.111.111-11')).toBe(false)
    expect(isValidCpf('123')).toBe(false)
  })

  it('aceita CPF válido', () => {
    expect(isValidCpf('390.533.447-05')).toBe(true)
  })

  it('parseBrDate retorna null para formato inválido', () => {
    expect(parseBrDate('99/99/9999')).toBeNull()
    expect(parseBrDate('32/01/2000')).toBeNull()
  })

  it('isValidBrBirthDate rejeita data futura', () => {
    const future = new Date()
    future.setFullYear(future.getFullYear() + 1)
    expect(isValidBrBirthDate('01/01/2030', future)).toBe(false)
  })

  it('isValidBrBirthDate rejeita idade acima de 120', () => {
    const today = new Date(2026, 0, 1)
    expect(isValidBrBirthDate('01/01/1800', today)).toBe(false)
  })
})
