import { getCurrentSeasonGuide } from '../../data/seasons'
import { useI18n } from '../../lib/i18n'
import { Container } from '../layout/Container'

export function SeasonNote() {
  const { t, localize } = useI18n()
  const season = getCurrentSeasonGuide()

  return (
    <section className="border-b border-rule" aria-labelledby="season-title">
      <Container className="grid gap-8 py-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end md:py-16">
        <div>
          <p className="ff-meta">{t('home.seasonEyebrow')}</p>
          <h2
            id="season-title"
            className="ff-display mt-3 text-[clamp(2rem,4vw,3rem)] text-ink"
          >
            {localize(season.title)}
          </h2>
          <p className="mt-4 max-w-md text-ink-muted">{localize(season.lead)}</p>
        </div>
        <ol className="space-y-0 border-t border-rule">
          {season.focus.map((item, index) => (
            <li
              key={item.en}
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-b border-rule py-4"
            >
              <span className="ff-meta pt-1">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm text-ink md:text-base">{localize(item)}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
