import type { Profession } from '../../features/registration/types/registration.types'

export async function fetchProfessions(): Promise<Profession[]> {
  const res = await fetch('/api/professions')
  if (!res.ok) {
    throw new Error('Não foi possível carregar as profissões')
  }
  return (await res.json()) as Profession[]
}
