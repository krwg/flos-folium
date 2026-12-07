import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Lightbox } from '../components/gallery/Lightbox'
import { Container } from '../components/layout/Container'
import { CareProfileChart } from '../components/specimen/CareProfileChart'
import {
  DefinitionTable,
  MatrixTable,
  SpineTable,
  TileTable,
} from '../components/specimen/DataTables'
import { NativeRangeMap } from '../components/specimen/NativeRangeMap'
import { SizeChart } from '../components/specimen/SizeChart'
import { SpecimenCard } from '../components/specimen/SpecimenCard'
import { WaterCalculator } from '../components/specimen/WaterCalculator'
import { MetaLabel } from '../components/ui/MetaLabel'
import { getRelatedSpecimens, getSpecimenBySlug } from '../data/collection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { assetPath } from '../lib/assets'
import { formatArchiveDate } from '../lib/format'
import { useI18n, type TranslationKey } from '../lib/i18n'
import type { ObservationType } from '../types'



function rangeLabel(
  range: { min: number; max: number } | undefined,
  unit: string,
  fallback: string,
) {
  if (!range) return fallback
  return `${range.min}–${range.max} ${unit}`
}

export function SpecimenPage() {
  const { slug = '' } = useParams()
  const { t, localize, locale } = useI18n()
  const specimen = getSpecimenBySlug(slug)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  useDocumentTitle(
    specimen
      ? `${specimen.accessionNumber} · ${specimen.scientificName}`
      : 'Flos & Folium',
    {
      description: specimen ? localize(specimen.description) : undefined,
      path: specimen ? `#/collection/${specimen.slug}` : '#/collection',
      image: specimen
        ? `https://krwg.github.io/flos-folium/assets/${specimen.images.cover}`
        : undefined,
    },
  )

  const gallery = useMemo(() => {
    if (!specimen) return []
    return specimen.images.gallery.map((path) => assetPath(path))
  }, [specimen])

  if (!specimen) {
    return <Navigate to="/collection" replace />
  }

  const related = getRelatedSpecimens(specimen)
  const lastObservation = [...specimen.observations].sort((a, b) =>
    b.date.localeCompare(a.date),
  )[0]
  const potLabel = `${localize(specimen.pot.color)}, ${localize(specimen.pot.material)}`
  const profile = specimen.careProfile
  const traits = specimen.traits

  const recordRows = [
    { label: t('specimen.accession'), value: specimen.accessionNumber },
    { label: t('specimen.commonName'), value: localize(specimen.commonName) },
    { label: t('specimen.scientificName'), value: specimen.scientificName },
    {
      label: t('specimen.family'),
      value: specimen.family ?? t('common.notDocumented'),
    },
    {
      label: t('specimen.acquired'),
      value: specimen.acquiredAt
        ? formatArchiveDate(specimen.acquiredAt, locale)
        : t('common.notDocumented'),
    },
    {
      label: t('specimen.location'),
      value: specimen.location
        ? `${specimen.location.zone}, ${t('specimen.position')} ${specimen.location.position}`
        : t('common.notDocumented'),
    },
    { label: t('specimen.pot'), value: potLabel },
    {
      label: t('specimen.condition'),
      value: t(`status.${specimen.status}`),
    },
    {
      label: t('specimen.lastObservation'),
      value: lastObservation
        ? formatArchiveDate(lastObservation.date, locale)
        : t('common.notDocumented'),
    },
  ]

  const taxonomyRows = [
    specimen.taxonomy?.kingdom
      ? { label: t('specimen.kingdom'), value: specimen.taxonomy.kingdom }
      : null,
    specimen.taxonomy?.order
      ? { label: t('specimen.order'), value: specimen.taxonomy.order }
      : null,
    specimen.taxonomy?.family || specimen.family
      ? {
          label: t('specimen.family'),
          value: specimen.taxonomy?.family ?? specimen.family!,
        }
      : null,
    specimen.taxonomy?.genus || specimen.genus
      ? {
          label: t('specimen.genus'),
          value: specimen.taxonomy?.genus ?? specimen.genus!,
        }
      : null,
    specimen.taxonomy?.species || specimen.scientificName
      ? {
          label: t('specimen.species'),
          value: specimen.taxonomy?.species ?? specimen.scientificName,
        }
      : null,
  ].filter(Boolean) as { label: string; value: string }[]

  const traitRows = traits
    ? [
        { label: t('specimen.plantType'), value: localize(traits.plantType) },
        { label: t('specimen.habit'), value: localize(traits.habit) },
        {
          label: t('specimen.height'),
          value: rangeLabel(
            traits.heightCm,
            t('specimen.cm'),
            t('common.notDocumented'),
          ),
        },
        {
          label: t('specimen.width'),
          value: rangeLabel(
            traits.widthCm,
            t('specimen.cm'),
            t('common.notDocumented'),
          ),
        },
        traits.leafColor
          ? { label: t('specimen.leafColor'), value: localize(traits.leafColor) }
          : null,
        traits.leafType
          ? { label: t('specimen.leafType'), value: localize(traits.leafType) }
          : null,
        traits.bloom
          ? { label: t('specimen.bloom'), value: localize(traits.bloom) }
          : null,
        traits.lifespan
          ? { label: t('specimen.lifespan'), value: localize(traits.lifespan) }
          : null,
        traits.growthRate
          ? {
              label: t('specimen.growthRate'),
              value: localize(traits.growthRate),
            }
          : null,
        traits.hardiness
          ? {
              label: t('specimen.hardiness'),
              value: localize(traits.hardiness),
            }
          : null,
        traits.nativeRange
          ? {
              label: t('specimen.nativeRange'),
              value: localize(traits.nativeRange),
            }
          : null,
        traits.plantingSeason
          ? {
              label: t('specimen.plantingSeason'),
              value: localize(traits.plantingSeason),
            }
          : null,
      ].filter(Boolean) as { label: string; value: string }[]
    : []

  const careDetailRows = profile
    ? [
        { label: t('specimen.light'), value: localize(profile.light) },
        {
          label: t('specimen.wateringDetail'),
          value: localize(profile.watering),
        },
        { label: t('specimen.substrate'), value: localize(profile.substrate) },
        profile.humidity
          ? {
              label: t('specimen.humidity'),
              value: localize(profile.humidity),
            }
          : null,
        { label: t('specimen.climate'), value: localize(profile.climate) },
        {
          label: t('specimen.maintenance'),
          value: localize(profile.maintenance),
        },
        {
          label: t('specimen.fertiliser'),
          value: profile.fertiliser
            ? localize(profile.fertiliser)
            : t('common.notDocumented'),
        },
        {
          label: t('specimen.propagation'),
          value: profile.propagation
            ? localize(profile.propagation)
            : t('common.notDocumented'),
        },
        profile.toxicity
          ? {
              label: t('specimen.toxicity'),
              value: localize(profile.toxicity),
            }
          : null,
      ].filter(Boolean) as { label: string; value: string }[]
    : []

  return (
    <>
      <Container className="border-b border-rule py-8 md:py-10">
        <Link
          to="/collection"
          className="ff-meta text-forest no-underline transition-opacity hover:opacity-70"
        >
          {t('common.backToCollection')}
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
          <div>
            <MetaLabel
              label={t('labels.specimen')}
              value={specimen.accessionNumber}
            />
            <h1 className="ff-display mt-4 text-[clamp(2.4rem,6vw,4.5rem)] italic text-ink">
              {specimen.scientificName}
            </h1>
            <p className="mt-3 text-lg text-ink-muted">
              {localize(specimen.commonName)}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4">
              {specimen.family ? (
                <MetaLabel label={t('labels.family')} value={specimen.family} />
              ) : null}
              <MetaLabel
                label={t('labels.status')}
                value={t(`status.${specimen.status}`)}
              />
              {specimen.acquiredAt ? (
                <MetaLabel
                  label={t('specimen.acquired')}
                  value={formatArchiveDate(specimen.acquiredAt, locale)}
                />
              ) : null}
            </div>
          </div>

          <figure>
            <div className="overflow-hidden border border-rule bg-surface">
              <img
                src={assetPath(specimen.images.cover)}
                alt={`${specimen.scientificName}, ${localize(specimen.commonName)}`}
                className="aspect-[4/5] w-full object-cover md:aspect-[5/4]"
                width={1200}
                height={1500}
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </figure>
        </div>

        <p className="mt-8 max-w-2xl text-ink-muted md:text-lg">
          {localize(specimen.description)}
        </p>
      </Container>

      <Container className="border-b border-rule py-14 md:py-20">
        <h2 className="ff-display text-3xl text-ink">
          {t('specimen.referenceGallery')}
        </h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          {t('specimen.referenceNote')}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {gallery.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`overflow-hidden border border-rule bg-surface text-left ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              onClick={() => setLightboxIndex(index)}
              aria-label={`${t('specimen.openImage')} ${index + 1}`}
            >
              <img
                src={src}
                alt=""
                className={`w-full object-cover transition-transform duration-700 hover:scale-[1.02] ${
                  index === 0 ? 'aspect-[4/5] h-full' : 'aspect-[4/5]'
                }`}
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
        {specimen.images.credits?.length ? (
          <div className="mt-8">
            <p className="ff-meta">{t('specimen.credits')}</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {specimen.images.credits.map((credit) => (
                <li key={credit.url ?? credit.source}>
                  {credit.url ? (
                    <a
                      href={credit.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-forest hover:text-ink"
                    >
                      {credit.source}
                    </a>
                  ) : (
                    credit.source
                  )}
                  {credit.license && credit.license !== credit.source
                    ? ` · ${credit.license}`
                    : ''}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>

      <Container className="grid gap-14 border-b border-rule py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-20">
        <section>
          <h2 className="ff-display text-3xl text-ink">
            {t('specimen.record')}
          </h2>
          <div className="mt-6">
            <MatrixTable rows={recordRows} />
          </div>
        </section>
        <section>
          <h2 className="ff-display text-3xl text-ink">
            {t('specimen.classification')}
          </h2>
          <div className="mt-6">
            <SpineTable rows={taxonomyRows} />
          </div>
        </section>
      </Container>

      {traits ? (
        <Container className="border-b border-rule py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <h2 className="ff-display text-3xl text-ink">
                {t('specimen.traits')}
              </h2>
              <div className="mt-6">
                <TileTable rows={traitRows} />
              </div>
            </div>
            <div className="space-y-6">
              <SizeChart
                heightCm={traits.heightCm}
                widthCm={traits.widthCm}
              />
              {traits.nativeRegions?.length ? (
                <NativeRangeMap
                  regionIds={traits.nativeRegions}
                  caption={t('specimen.nativeMap')}
                />
              ) : null}
            </div>
          </div>
        </Container>
      ) : null}

      {profile ? (
        <Container className="border-b border-rule py-14 md:py-20">
          <h2 className="ff-display text-3xl text-ink">
            {t('specimen.careGuide')}
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <CareProfileChart
              difficulty={profile.difficulty}
              sun={profile.sun}
              water={profile.water}
            />
            <WaterCalculator
              baselineMin={profile.waterBaselineDays.min}
              baselineMax={profile.waterBaselineDays.max}
              waterNeed={profile.water}
            />
          </div>

          <div className="mt-12">
            <DefinitionTable rows={careDetailRows} />
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div className="border border-rule bg-mist/40 p-6">
              <h3 className="ff-display text-2xl text-ink">
                {t('specimen.pros')}
              </h3>
              <ul className="mt-4 space-y-3">
                {profile.pros.map((item) => (
                  <li
                    key={item.en}
                    className="border-b border-rule/80 py-3 text-ink-muted"
                  >
                    {localize(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-rule bg-surface p-6">
              <h3 className="ff-display text-2xl text-ink">
                {t('specimen.cons')}
              </h3>
              <ul className="mt-4 space-y-3">
                {profile.cons.map((item) => (
                  <li
                    key={item.en}
                    className="border-b border-rule py-3 text-ink-muted"
                  >
                    {localize(item)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="ff-display text-2xl text-ink">
                {t('specimen.problems')}
              </h3>
              <ul className="mt-4 space-y-3">
                {profile.commonProblems.map((item) => (
                  <li
                    key={item.en}
                    className="border-b border-rule py-3 text-ink-muted"
                  >
                    {localize(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="ff-display text-2xl text-ink">
                {t('specimen.facts')}
              </h3>
              <ul className="mt-4 space-y-3">
                {profile.facts.map((item) => (
                  <li
                    key={item.en}
                    className="border-b border-rule py-3 text-ink-muted"
                  >
                    {localize(item)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      ) : null}

      <Container className="border-b border-rule py-14 md:py-20">
        <h2 className="ff-display text-3xl text-ink">
          {t('specimen.timeline')}
        </h2>
        {specimen.observations.length === 0 ? (
          <p className="mt-6 text-ink-muted">{t('specimen.noObservations')}</p>
        ) : (
          <ol className="mt-8 space-y-0">
            {[...specimen.observations]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((observation) => (
                <li
                  key={observation.id}
                  className="grid gap-4 border-t border-rule py-8 md:grid-cols-[10rem_minmax(0,1fr)]"
                >
                  <p className="ff-meta">
                    {formatArchiveDate(observation.date, locale)}
                  </p>
                  <div>
                    <p className="ff-meta text-ink-muted">
                      {t(
                        `observations.${observation.type as ObservationType}` as TranslationKey,
                      )}
                    </p>
                    <h3 className="ff-display mt-2 text-xl text-ink sm:text-2xl">
                      {localize(observation.title)}
                    </h3>
                    <p className="mt-3 max-w-2xl text-ink-muted">
                      {localize(observation.description)}
                    </p>
                  </div>
                </li>
              ))}
          </ol>
        )}
      </Container>

      <Container className="py-14 md:py-20">
        <h2 className="ff-display text-3xl text-ink">
          {t('specimen.related')}
        </h2>
        {related.length === 0 ? (
          <p className="mt-6 text-ink-muted">{t('specimen.noRelated')}</p>
        ) : (
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <SpecimenCard key={item.id} specimen={item} />
            ))}
          </div>
        )}
      </Container>

      {lightboxIndex !== null ? (
        <Lightbox
          images={gallery}
          index={lightboxIndex}
          alt={`${specimen.scientificName} reference`}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      ) : null}
    </>
  )
}
