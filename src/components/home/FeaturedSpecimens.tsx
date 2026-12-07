import { Link } from 'react-router-dom'
import { getFeaturedSpecimens } from '../../data/collection'
import { assetPath } from '../../lib/assets'
import { useI18n } from '../../lib/i18n'
import { MetaLabel } from '../ui/MetaLabel'
import { Container } from '../layout/Container'

export function FeaturedSpecimens() {
  const { t, localize } = useI18n()
  const featured = getFeaturedSpecimens().slice(0, 4)

  if (featured.length === 0) {
    return (
      <section className="border-b border-rule">
        <Container className="py-16">
          <p className="ff-meta">{t('home.emptyFeatured')}</p>
        </Container>
      </section>
    )
  }

  const [primary, ...rest] = featured

  return (
    <section className="border-b border-rule" aria-labelledby="featured-title">
      <Container className="py-14 md:py-20">
        <div className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="featured-title"
              className="ff-display text-[clamp(2rem,4vw,3rem)] text-ink"
            >
              {t('home.featuredTitle')}
            </h2>
            <p className="mt-3 max-w-md text-ink-muted">{t('home.featuredLead')}</p>
          </div>
          <Link
            to="/collection"
            className="ff-meta text-forest no-underline transition-opacity hover:opacity-70"
          >
            {t('common.viewCollection')}
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <Link
            to={`/collection/${primary.slug}`}
            className="group block no-underline"
          >
            <div className="overflow-hidden border border-rule bg-surface">
              <img
                src={assetPath(primary.images.cover)}
                alt={`${primary.scientificName}, ${localize(primary.commonName)}`}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] md:aspect-[5/4]"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mt-4 space-y-2">
              <MetaLabel
                label={t('labels.specimen')}
                value={primary.accessionNumber}
              />
              <h3 className="ff-display text-3xl italic text-ink md:text-4xl">
                {primary.scientificName}
              </h3>
              <p className="text-sm text-ink-muted">
                {localize(primary.commonName)}
                {primary.family ? ` · ${primary.family}` : ''}
              </p>
              <p className="max-w-lg text-sm text-ink-muted">
                {localize(primary.description)}
              </p>
            </div>
          </Link>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((specimen) => (
              <Link
                key={specimen.id}
                to={`/collection/${specimen.slug}`}
                className="group grid gap-4 no-underline sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-start lg:grid-cols-1 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              >
                <div className="overflow-hidden border border-rule bg-surface">
                  <img
                    src={assetPath(specimen.images.cover)}
                    alt={`${specimen.scientificName}, ${localize(specimen.commonName)}`}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="space-y-2">
                  <MetaLabel
                    label={t('labels.specimen')}
                    value={specimen.accessionNumber}
                  />
                  <h3 className="ff-display text-2xl italic text-ink">
                    {specimen.scientificName}
                  </h3>
                  <p className="text-sm text-ink-muted">
                    {localize(specimen.commonName)}
                  </p>
                  {specimen.family ? (
                    <p className="ff-meta">{specimen.family}</p>
                  ) : null}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
