import { describe, expect, it } from 'vitest'
import {
  maskCep,
  maskCpf,
  maskCurrencyBrl,
  maskDateBr,
  maskPhoneBr,
  onlyDigits,
  parseCurrencyToNumber,
} from './masks'

describe('masks', () => {
  it('onlyDigits remove não numéricos', () => {
    expect(onlyDigits('a1b2')).toBe('12')
  })

  it('maskCpf limita a 11 dígitos', () => {
    expect(maskCpf('123456789012345')).toMatch(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)
  })

  it('maskPhoneBr formata celular', () => {
    expect(maskPhoneBr('11988887777')).toBe('(11) 98888-7777')
  })

  it('maskCep formata 8 dígitos', () => {
    expect(maskCep('01001000')).toBe('01001-000')
  })

  it('maskDateBr formata data', () => {
    expect(maskDateBr('04111997')).toBe('04/11/1997')
  })

  it('maskCurrencyBrl e parseCurrencyToNumber', () => {
    const m = maskCurrencyBrl('500000')
    expect(m).toContain('5.000,00')
    expect(parseCurrencyToNumber(m)).toBe(5000)
    expect(parseCurrencyToNumber('')).toBeNull()
  })
})
