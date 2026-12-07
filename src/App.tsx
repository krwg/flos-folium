import { AppRouter } from './app/router'
import { I18nProvider } from './lib/i18n'

export default function App() {
  return (
    <I18nProvider>
      <AppRouter />
    </I18nProvider>
  )
}
