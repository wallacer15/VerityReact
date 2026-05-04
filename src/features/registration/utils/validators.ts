function calcDigit(digits: string, factor: number): number {
  let total = 0
  for (let i = 0; i < digits.length; i++) {
    total += Number(digits[i]) * (factor - i)
  }
  const rest = (total * 10) % 11
  return rest === 10 ? 0 : rest
}

export function isValidCpf(value: string): boolean {
  const digits = (value ?? '').replace(/\D/g, '')
  if (digits.length !== 11) {
    return false
  }
  if (/^(\d)\1+$/.test(digits)) {
    return false
  }
  const d1 = calcDigit(digits.slice(0, 9), 10)
  const d2 = calcDigit(digits.slice(0, 10), 11)
  return d1 === Number(digits[9]) && d2 === Number(digits[10])
}

export interface ParsedBrDate {
  day: number
  month: number
  year: number
  date: Date
}

export function parseBrDate(value: string): ParsedBrDate | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value ?? '')
  if (!match) {
    return null
  }
  const day = Number(match[1])
  const month = Number(match[2])
  const year = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null
  }
  return { day, month, year, date }
}

export function isValidBrBirthDate(value: string, today: Date = new Date()): boolean {
  const parsed = parseBrDate(value)
  if (!parsed) {
    return false
  }
  if (parsed.date.getTime() > today.getTime()) {
    return false
  }
  const age = today.getFullYear() - parsed.date.getFullYear()
  const m = today.getMonth() - parsed.date.getMonth()
  const adjustedAge = m < 0 || (m === 0 && today.getDate() < parsed.date.getDate()) ? age - 1 : age
  if (adjustedAge > 120) {
    return false
  }
  return true
}
