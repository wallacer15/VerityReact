import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { fetchProfessions } from './profession.service'

describe('profession.service', () => {
  it('lança quando resposta não ok', async () => {
    server.use(
      http.get('/api/professions', () => {
        return new HttpResponse(null, { status: 500 })
      }),
    )
    await expect(fetchProfessions()).rejects.toThrow('Não foi possível carregar')
  })
})
