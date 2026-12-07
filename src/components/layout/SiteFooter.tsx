import { Link } from 'react-router-dom'
import { useI18n } from '../../lib/i18n'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { Wordmark } from '../ui/Wordmark'
import { Container } from './Container'

const links = [
  { to: '/', key: 'nav.home' as const },
  { to: '/collection', key: 'nav.collection' as const },
  { to: '/journal', key: 'nav.journal' as const },
  { to: '/window', key: 'nav.window' as const },
  { to: '/compare', key: 'nav.compare' as const },
  { to: '/about', key: 'nav.about' as const },
]

export function SiteFooter() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-rule bg-surface">
      <Container className="grid gap-8 py-12 sm:gap-10 sm:py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Wordmark size="sm" />
          <p className="max-w-sm text-sm text-ink-muted">{t('footer.tagline')}</p>
          <p className="ff-meta">{t('footer.version')}</p>
        </div>

        <div>
          <p className="ff-meta mb-4">{t('footer.project')}</p>
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-ink-muted no-underline transition-colors duration-300 hover:text-forest"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 md:justify-self-end">
          <LanguageSwitcher />
          <p className="text-sm text-ink-faint">
            © {year} Flos & Folium. {t('common.copyright')}
          </p>
        </div>
      </Container>
    </footer>
  )
}
