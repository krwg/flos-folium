import { Link } from 'react-router-dom'
import { getLatestJournalEntries, getSpecimens } from '../../data/collection'
import { assetPath } from '../../lib/assets'
import { formatArchiveDate } from '../../lib/format'
import { useI18n } from '../../lib/i18n'
import { MetaLabel } from '../ui/MetaLabel'
import { Container } from '../layout/Container'

function specimenLabel(specimenId?: string) {
  if (!specimenId) return null
  const specimen = getSpecimens().find((item) => item.id === specimenId)
  return specimen?.accessionNumber ?? null
}

export function LatestObservations() {
  const { t, localize, locale } = useI18n()
  const entries = getLatestJournalEntries(3)

  if (entries.length === 0) {
    return (
      <section className="border-b border-rule">
        <Container className="py-16">
          <p className="ff-meta">{t('home.emptyJournal')}</p>
        </Container>
      </section>
    )
  }

  const [featured, ...rest] = entries

  return (
    <section className="border-b border-rule" aria-labelledby="journal-title">
      <Container className="py-14 md:py-20">
        <div className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="journal-title"
              className="ff-display text-[clamp(2rem,4vw,3rem)] text-ink"
            >
              {t('home.journalTitle')}
            </h2>
            <p className="mt-3 max-w-md text-ink-muted">{t('home.journalLead')}</p>
          </div>
          <Link
            to="/journal"
            className="ff-meta text-forest no-underline transition-opacity hover:opacity-70"
          >
            {t('common.viewJournal')}
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Link
            to={`/journal/${featured.slug}`}
            className="group block border-t border-rule pt-6 no-underline"
          >
            {featured.image ? (
              <div className="mb-5 overflow-hidden border border-rule bg-surface">
                <img
                  src={assetPath(featured.image)}
                  alt=""
                  className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                  loading="lazy"
                />
              </div>
            ) : null}
            <p className="ff-meta">{formatArchiveDate(featured.date, locale)}</p>
            <h3 className="ff-display mt-3 text-3xl text-ink md:text-4xl">
              {localize(featured.title)}
            </h3>
            {specimenLabel(featured.specimenId) ? (
              <div className="mt-3">
                <MetaLabel
                  label={t('labels.specimen')}
                  value={specimenLabel(featured.specimenId)!}
                />
              </div>
            ) : null}
            <p className="mt-4 max-w-xl text-ink-muted">
              {localize(featured.excerpt)}
            </p>
          </Link>

          <div className="space-y-0 border-t border-rule lg:border-t-0 lg:border-l lg:pl-10">
            {rest.map((entry) => {
              const accession = specimenLabel(entry.specimenId)
              const linked = entry.specimenId
                ? getSpecimens().find((item) => item.id === entry.specimenId)
                : undefined

              return (
                <Link
                  key={entry.id}
                  to={`/journal/${entry.slug}`}
                  className="block border-b border-rule py-6 no-underline transition-colors hover:bg-surface/40"
                >
                  <p className="ff-meta">{formatArchiveDate(entry.date, locale)}</p>
                  <h3 className="ff-display mt-2 text-2xl text-ink">
                    {localize(entry.title)}
                  </h3>
                  {accession ? (
                    <div className="mt-3">
                      <MetaLabel label={t('labels.specimen')} value={accession} />
                      {linked ? (
                        <p className="mt-1 text-sm italic text-ink-muted">
                          {linked.scientificName}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                  <p className="mt-3 text-sm text-ink-muted">
                    {localize(entry.excerpt)}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
