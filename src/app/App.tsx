import { RegistrationPage } from '../features/registration/RegistrationPage'
import { AppProviders } from './providers/AppProviders'

export function App() {
  return (
    <AppProviders>
      <RegistrationPage />
    </AppProviders>
  )
}
