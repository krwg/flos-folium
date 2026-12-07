import { getCollectionStats } from '../../data/collection'
import { useI18n } from '../../lib/i18n'
import { Container } from '../layout/Container'

export function CollectionOverview() {
  const { t } = useI18n()
  const stats = getCollectionStats()

  const items = [
    { label: t('home.statSpecimens'), value: stats.specimens },
    { label: t('home.statSpecies'), value: stats.species },
    { label: t('home.statFamilies'), value: stats.families },
    { label: t('home.statEntries'), value: stats.journalEntries },
  ]

  return (
    <section className="border-b border-rule bg-surface/60" aria-labelledby="stats-title">
      <Container className="py-12 md:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="stats-title" className="ff-meta text-ink-muted">
            {t('home.statsTitle')}
          </h2>
          <p className="ff-meta">F&F</p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-rule pt-8 md:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="border-l border-rule pl-4 md:pl-5">
              <dt className="ff-meta">{item.label}</dt>
              <dd className="ff-display mt-3 text-4xl text-ink md:text-5xl">
                {String(item.value).padStart(2, '0')}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
