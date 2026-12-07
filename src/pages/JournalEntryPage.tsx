import { Link, Navigate, useParams } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { MetaLabel } from '../components/ui/MetaLabel'
import { getJournalEntryBySlug, getSpecimenById } from '../data/collection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { assetPath } from '../lib/assets'
import { formatArchiveDate } from '../lib/format'
import { useI18n } from '../lib/i18n'

export function JournalEntryPage() {
  const { slug = '' } = useParams()
  const { t, localize, locale } = useI18n()
  const entry = getJournalEntryBySlug(slug)
  const specimen = entry?.specimenId
    ? getSpecimenById(entry.specimenId)
    : undefined

  useDocumentTitle(
    entry ? `${localize(entry.title)} · Flos & Folium` : 'Flos & Folium',
    {
      description: entry ? localize(entry.excerpt) : undefined,
      path: entry ? `#/journal/${entry.slug}` : '#/journal',
    },
  )

  if (!entry) {
    return <Navigate to="/journal" replace />
  }

  return (
    <Container className="py-10 md:py-16">
      <Link
        to="/journal"
        className="ff-meta text-forest no-underline transition-opacity hover:opacity-70"
      >
        {t('common.backToJournal')}
      </Link>

      <article className="mx-auto mt-10 max-w-3xl">
        <p className="ff-meta">{formatArchiveDate(entry.date, locale)}</p>
        <h1 className="ff-display mt-4 text-[clamp(2.4rem,6vw,4rem)] text-ink">
          {localize(entry.title)}
        </h1>

        {specimen ? (
          <div className="mt-6">
            <MetaLabel
              label={t('journal.associated')}
              value={specimen.accessionNumber}
            />
            <Link
              to={`/collection/${specimen.slug}`}
              className="mt-2 inline-block text-sm italic text-forest no-underline hover:text-ink"
            >
              {specimen.scientificName}
            </Link>
          </div>
        ) : null}

        {entry.image ? (
          <figure className="mt-10">
            <div className="overflow-hidden border border-rule bg-surface">
              <img
                src={assetPath(entry.image)}
                alt=""
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </figure>
        ) : null}

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-muted">
          {localize(entry.body)
            .split('\n')
            .filter(Boolean)
            .map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
        </div>
      </article>
    </Container>
  )
}
