import { setupWorker } from 'msw/browser'
import { browserHandlers } from './handlers'

export async function startMockWorker(): Promise<void> {
  const worker = setupWorker(...browserHandlers)
  await worker.start({
    onUnhandledRequest: 'bypass',
  })
}
