export function onlyDigits(value: string): string {
  return (value ?? '').replace(/\D/g, '')
}

export function maskCpf(value: string): string {
  const d = onlyDigits(value).slice(0, 11)
  const p1 = d.slice(0, 3)
  const p2 = d.slice(3, 6)
  const p3 = d.slice(6, 9)
  const p4 = d.slice(9, 11)
  if (d.length <= 3) return p1
  if (d.length <= 6) return `${p1}.${p2}`
  if (d.length <= 9) return `${p1}.${p2}.${p3}`
  return `${p1}.${p2}.${p3}-${p4}`
}

export function maskPhoneBr(value: string): string {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length === 0) return ''
  const ddd = d.slice(0, 2)
  const rest = d.slice(2)
  if (d.length <= 2) return `(${ddd}`
  if (d.length <= 6) return `(${ddd}) ${rest}`
  if (d.length <= 10) {
    return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`
  }
  return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`
}

export function maskCep(value: string): string {
  const d = onlyDigits(value).slice(0, 8)
  if (d.length <= 5) return d
  return `${d.slice(0, 5)}-${d.slice(5)}`
}

export function maskDateBr(value: string): string {
  const d = onlyDigits(value).slice(0, 8)
  if (d.length <= 2) return d
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
}

export function maskCurrencyBrl(value: string): string {
  const digits = onlyDigits(value)
  if (digits.length === 0) return ''
  const asNumber = Number(digits) / 100
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(asNumber)
}

export function parseCurrencyToNumber(value: string): number | null {
  const digits = onlyDigits(value)
  if (digits.length === 0) return null
  return Number(digits) / 100
}
