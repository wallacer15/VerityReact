import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import './index.css'
import { applyStoredTheme } from './shared/theme'

applyStoredTheme()

async function enableMocks() {
  if (!import.meta.env.DEV) return
  const { startMockWorker } = await import('./mocks/browser')
  await startMockWorker()
}

void enableMocks().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
