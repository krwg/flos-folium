import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { MetaLabel } from '../components/ui/MetaLabel'
import { getJournalEntries, getSpecimenById } from '../data/collection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { assetPath } from '../lib/assets'
import { formatArchiveDate } from '../lib/format'
import { useI18n } from '../lib/i18n'

export function JournalPage() {
  const { t, localize, locale } = useI18n()
  useDocumentTitle(`${t('journal.title')} · Flos & Folium`, {
    description: t('journal.lead'),
    path: '#/journal',
  })

  const entries = getJournalEntries()
  const [featured, ...rest] = entries

  return (
    <>
      <PageIntro title={t('journal.title')} lead={t('journal.lead')} />

      <Container className="py-12 md:py-16">
        {entries.length === 0 ? (
          <p className="text-lg text-ink-muted">{t('journal.empty')}</p>
        ) : (
          <div className="space-y-16">
            {featured ? (
              <article>
                <p className="ff-meta mb-4">{t('journal.featured')}</p>
                <Link
                  to={`/journal/${featured.slug}`}
                  className="group grid gap-8 no-underline lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end"
                >
                  {featured.image ? (
                    <div className="overflow-hidden border border-rule bg-surface">
                      <img
                        src={assetPath(featured.image)}
                        alt=""
                        className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[3/2] border border-rule bg-surface" />
                  )}
                  <div>
                    <p className="ff-meta">
                      {formatArchiveDate(featured.date, locale)}
                    </p>
                    <h2 className="ff-display mt-3 text-[clamp(2rem,4vw,3.25rem)] text-ink">
                      {localize(featured.title)}
                    </h2>
                    {featured.specimenId ? (
                      <div className="mt-4">
                        <MetaLabel
                          label={t('journal.associated')}
                          value={
                            getSpecimenById(featured.specimenId)
                              ?.accessionNumber ?? featured.specimenId
                          }
                        />
                      </div>
                    ) : null}
                    <p className="mt-4 max-w-md text-ink-muted">
                      {localize(featured.excerpt)}
                    </p>
                  </div>
                </Link>
              </article>
            ) : null}

            <div className="border-t border-rule">
              {rest.map((entry) => {
                const specimen = entry.specimenId
                  ? getSpecimenById(entry.specimenId)
                  : undefined

                return (
                  <Link
                    key={entry.id}
                    to={`/journal/${entry.slug}`}
                    className="grid gap-6 border-b border-rule py-8 no-underline transition-colors hover:bg-surface/40 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,14rem)] md:items-start"
                  >
                    <p className="ff-meta">
                      {formatArchiveDate(entry.date, locale)}
                    </p>
                    <div>
                      <h3 className="ff-display text-2xl text-ink md:text-3xl">
                        {localize(entry.title)}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm text-ink-muted md:text-base">
                        {localize(entry.excerpt)}
                      </p>
                      {specimen ? (
                        <div className="mt-4">
                          <MetaLabel
                            label={t('labels.specimen')}
                            value={specimen.accessionNumber}
                          />
                        </div>
                      ) : null}
                    </div>
                    {entry.image ? (
                      <img
                        src={assetPath(entry.image)}
                        alt=""
                        className="aspect-[4/3] w-full border border-rule object-cover"
                        loading="lazy"
                      />
                    ) : null}
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </Container>
    </>
  )
}
