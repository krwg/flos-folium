import { Link } from 'react-router-dom'
import { getSpecimens } from '../../data/collection'
import { useI18n } from '../../lib/i18n'
import { Container } from '../layout/Container'

export function FamilyAtlas() {
  const { t } = useI18n()
  const specimens = getSpecimens()
  const total = specimens.length || 1

  const families = Object.entries(
    specimens.reduce<Record<string, number>>((acc, specimen) => {
      const family = specimen.family ?? t('common.notDocumented')
      acc[family] = (acc[family] ?? 0) + 1
      return acc
    }, {}),
  ).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))

  return (
    <section className="border-b border-rule bg-surface/40" aria-labelledby="atlas-title">
      <Container className="py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="atlas-title"
              className="ff-display text-[clamp(2rem,4vw,3rem)] text-ink"
            >
              {t('home.atlasTitle')}
            </h2>
            <p className="mt-3 max-w-md text-ink-muted">{t('home.atlasLead')}</p>
          </div>
          <Link
            to="/collection"
            className="ff-meta text-forest no-underline transition-opacity hover:opacity-70"
          >
            {t('common.viewCollection')}
          </Link>
        </div>

        <ul className="space-y-5">
          {families.map(([family, count]) => {
            const width = Math.max((count / total) * 100, 8)
            return (
              <li key={family}>
                <div className="mb-2 flex items-baseline justify-between gap-4">
                  <p className="text-sm text-ink md:text-base">{family}</p>
                  <p className="font-mono text-sm text-ink-muted">
                    {String(count).padStart(2, '0')}
                  </p>
                </div>
                <div className="h-3 border border-rule bg-paper">
                  <div
                    className="h-full bg-forest/80"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
