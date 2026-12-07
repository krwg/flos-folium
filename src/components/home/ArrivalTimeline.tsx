import { Link } from 'react-router-dom'
import { getSpecimens } from '../../data/collection'
import { formatArchiveDate } from '../../lib/format'
import { useI18n } from '../../lib/i18n'
import { Container } from '../layout/Container'

export function ArrivalTimeline() {
  const { t, localize, locale } = useI18n()
  const arrivals = [...getSpecimens()]
    .filter((specimen) => specimen.acquiredAt)
    .sort((a, b) => (b.acquiredAt ?? '').localeCompare(a.acquiredAt ?? ''))

  return (
    <section className="border-b border-rule" aria-labelledby="arrivals-title">
      <Container className="py-12 md:py-16">
        <div className="mb-8 max-w-xl md:mb-10">
          <h2
            id="arrivals-title"
            className="ff-display text-[clamp(2rem,4vw,3rem)] text-ink"
          >
            {t('home.arrivalsTitle')}
          </h2>
          <p className="mt-3 text-ink-muted">{t('home.arrivalsLead')}</p>
        </div>

        <ol className="relative space-y-0 border-l border-forest/35 pl-6">
          {arrivals.map((specimen) => (
            <li key={specimen.id} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[1.54rem] top-1.5 h-2.5 w-2.5 rounded-full bg-forest" />
              <p className="ff-meta">
                {specimen.acquiredAt
                  ? formatArchiveDate(specimen.acquiredAt, locale)
                  : t('common.notDocumented')}
              </p>
              <Link
                to={`/collection/${specimen.slug}`}
                className="mt-2 block no-underline"
              >
                <h3 className="ff-display text-2xl italic text-ink transition-colors hover:text-forest">
                  {specimen.scientificName}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {specimen.accessionNumber} · {localize(specimen.commonName)}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}