export function parseCurrency(value: string | number | null | undefined): number {
  if (value === null || value === undefined || value === '') {
    return 0
  }
  if (typeof value === 'number') {
    return value
  }
  const digits = value.replace(/\D/g, '')
  if (!digits) {
    return 0
  }
  return Number(digits) / 100
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  })
}

export function formatDateBr(value: Date): string {
  return value.toLocaleDateString('pt-BR')
}

export function formatDateTimeBr(value: Date): string {
  return `${value.toLocaleDateString('pt-BR')} ${value.toLocaleTimeString('pt-BR')}`
}
