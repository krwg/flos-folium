import { Link } from 'react-router-dom'
import { assetPath } from '../../lib/assets'
import { useI18n } from '../../lib/i18n'
import type { Specimen } from '../../types'
import { MetaLabel } from '../ui/MetaLabel'

type SpecimenCardProps = {
  specimen: Specimen
  featured?: boolean
}

export function SpecimenCard({ specimen, featured = false }: SpecimenCardProps) {
  const { t, localize } = useI18n()

  return (
    <Link
      to={`/collection/${specimen.slug}`}
      className={`group block no-underline ${
        featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <div className="overflow-hidden border border-rule bg-surface">
        <img
          src={assetPath(specimen.images.cover)}
          alt={`${specimen.scientificName}, ${localize(specimen.commonName)}`}
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] ${
            featured ? 'aspect-[5/4]' : 'aspect-[4/5]'
          }`}
          loading="lazy"
          decoding="async"
          width={featured ? 1200 : 800}
          height={featured ? 960 : 1000}
        />
      </div>
      <div className="mt-4 space-y-2">
        <MetaLabel
          label={t('labels.specimen')}
          value={specimen.accessionNumber}
        />
        <h3
          className={`ff-display italic text-ink ${
            featured ? 'text-3xl md:text-4xl' : 'text-2xl'
          }`}
        >
          {specimen.scientificName}
        </h3>
        <p className="text-sm text-ink-muted">
          {localize(specimen.commonName)}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {specimen.family ? (
            <p className="ff-meta">{specimen.family}</p>
          ) : null}
          <p className="ff-meta text-ink-muted">
            {t(`status.${specimen.status}`)}
          </p>
        </div>
      </div>
    </Link>
  )
}
