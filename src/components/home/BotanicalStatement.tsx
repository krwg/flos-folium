import { assetPath } from '../../lib/assets'
import { useI18n } from '../../lib/i18n'
import { Container } from '../layout/Container'

export function BotanicalStatement() {
  const { t } = useI18n()

  return (
    <section className="border-b border-rule" aria-labelledby="statement-title">
      <Container className="grid gap-10 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-center md:py-24">
        <figure className="order-2 md:order-1">
          <div className="mx-auto max-w-xs border border-rule bg-paper p-6 md:mx-0">
            <img
              src={assetPath('illustrations/leaf-venation.svg')}
              alt=""
              className="w-full"
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 space-y-1 text-center md:text-left">
            <p className="ff-meta">{t('labels.plate')}</p>
            <p className="text-sm text-ink-muted">{t('labels.leafVenation')}</p>
          </figcaption>
        </figure>

        <div className="order-1 md:order-2 md:pl-8 lg:pl-16">
          <h2
            id="statement-title"
            className="ff-display text-[clamp(2rem,4vw,3.25rem)] text-ink"
          >
            {t('home.statementTitle')}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">
            {t('home.statementBody')}
          </p>
        </div>
      </Container>
    </section>
  )
}
