import { useEffect, useState } from 'react'
import { fetchProfessions } from '../../../shared/services/profession.service'
import type { Profession } from '../types/registration.types'

export function useProfessions() {
  const [professions, setProfessions] = useState<Profession[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    void (async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProfessions()
        if (!active) return
        setProfessions(data)
      } catch {
        if (!active) return
        setError('Não foi possível carregar as profissões.')
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    })()

    return () => {
      active = false
    }
  }, [])

  return { professions, loading, error }
}
