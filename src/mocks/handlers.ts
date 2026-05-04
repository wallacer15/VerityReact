import { delay, http, HttpResponse } from 'msw'
import { PROFESSIONS } from './data/professions'
import { VIACEP_FIXTURE } from './data/viacep'

export const professionsHandler = http.get('/api/professions', async () => {
  await delay(300)
  return HttpResponse.json(PROFESSIONS)
})

export const viaCepHandler = http.get('https://viacep.com.br/ws/:cep/json/', ({ params }) => {
  const cep = String(params['cep'] ?? '').replace(/\D/g, '')
  if (cep.length !== 8) {
    return new HttpResponse(null, { status: 400 })
  }
  if (cep === '99999999') {
    return HttpResponse.json({ erro: true })
  }
  return HttpResponse.json({ ...VIACEP_FIXTURE, cep })
})

export const browserHandlers = [professionsHandler]
export const testHandlers = [professionsHandler, viaCepHandler]
