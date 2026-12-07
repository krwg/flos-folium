import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../lib/i18n'

export function NotFoundPage() {
  const { t } = useI18n()
  useDocumentTitle(`${t('notFound.title')} · Flos & Folium`, {
    description: t('notFound.body'),
    path: '#/404',
  })

  return (
    <Container className="py-24">
      <p className="ff-meta">{t('labels.archive')}</p>
      <p className="ff-meta mt-1 text-ink-muted">{t('notFound.code')}</p>
      <h1 className="ff-display mt-4 text-4xl text-ink md:text-5xl">
        {t('notFound.title')}
      </h1>
      <p className="mt-4 max-w-md text-ink-muted">{t('notFound.body')}</p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center text-sm text-forest no-underline hover:text-ink"
      >
        {t('notFound.home')}
      </Link>
    </Container>
  )
}
