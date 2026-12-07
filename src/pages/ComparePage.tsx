import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { CareProfileChart } from '../components/specimen/CareProfileChart'
import { SizeChart } from '../components/specimen/SizeChart'
import { MetaLabel } from '../components/ui/MetaLabel'
import { getSpecimens } from '../data/collection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { assetPath } from '../lib/assets'
import { useI18n } from '../lib/i18n'
import type { Specimen } from '../types'

const selectClass =
  'min-h-11 w-full border border-rule bg-paper px-3 text-sm text-ink outline-none focus:border-forest'

function SpecimenPicker({
  label,
  value,
  excludeId,
  onChange,
  specimens,
}: {
  label: string
  value: string
  excludeId?: string
  onChange: (id: string) => void
  specimens: Specimen[]
}) {
  return (
    <label className="block">
      <span className="ff-meta mb-2 block">{label}</span>
      <select
        className={selectClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {specimens
          .filter((specimen) => specimen.id !== excludeId)
          .map((specimen) => (
            <option key={specimen.id} value={specimen.id}>
              {specimen.accessionNumber} · {specimen.scientificName}
            </option>
          ))}
      </select>
    </label>
  )
}

function CompareColumn({ specimen }: { specimen: Specimen }) {
  const { t, localize } = useI18n()
  const traits = specimen.traits
  const profile = specimen.careProfile

  return (
    <article className="min-w-0 border border-rule bg-paper p-5 sm:p-6">
      <Link to={`/collection/${specimen.slug}`} className="group block no-underline">
        <div className="overflow-hidden border border-rule bg-surface">
          <img
            src={assetPath(specimen.images.cover)}
            alt={`${specimen.scientificName}, ${localize(specimen.commonName)}`}
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
        </div>
        <MetaLabel
          className="mt-4"
          label={t('labels.specimen')}
          value={specimen.accessionNumber}
        />
        <h2 className="ff-display mt-2 text-2xl italic text-ink sm:text-3xl">
          {specimen.scientificName}
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          {localize(specimen.commonName)}
        </p>
      </Link>

      <dl className="mt-6 space-y-3 border-t border-rule pt-4">
        <div className="flex justify-between gap-4 text-sm">
          <dt className="ff-meta">{t('specimen.family')}</dt>
          <dd className="text-right text-ink">
            {specimen.family ?? t('common.notDocumented')}
          </dd>
        </div>
        <div className="flex justify-between gap-4 text-sm">
          <dt className="ff-meta">{t('specimen.nativeRange')}</dt>
          <dd className="max-w-[14rem] text-right text-ink">
            {traits?.nativeRange
              ? localize(traits.nativeRange)
              : t('common.notDocumented')}
          </dd>
        </div>
        <div className="flex justify-between gap-4 text-sm">
          <dt className="ff-meta">{t('specimen.difficulty')}</dt>
          <dd className="text-right text-ink">
            {profile ? t(`care.${profile.difficulty}`) : t('common.notDocumented')}
          </dd>
        </div>
      </dl>

      {traits ? (
        <div className="mt-6">
          <SizeChart heightCm={traits.heightCm} widthCm={traits.widthCm} />
        </div>
      ) : null}

      {profile ? (
        <div className="mt-6">
          <CareProfileChart
            difficulty={profile.difficulty}
            sun={profile.sun}
            water={profile.water}
          />
        </div>
      ) : null}
    </article>
  )
}

export function ComparePage() {
  const { t } = useI18n()
  const specimens = getSpecimens()
  const [leftId, setLeftId] = useState(specimens[0]?.id ?? '')
  const [rightId, setRightId] = useState(specimens[1]?.id ?? specimens[0]?.id ?? '')

  useDocumentTitle(`${t('compare.title')} · Flos & Folium`, {
    description: t('compare.lead'),
    path: '#/compare',
  })

  const left = useMemo(
    () => specimens.find((specimen) => specimen.id === leftId) ?? null,
    [leftId, specimens],
  )
  const right = useMemo(
    () => specimens.find((specimen) => specimen.id === rightId) ?? null,
    [rightId, specimens],
  )

  const swap = () => {
    setLeftId(rightId)
    setRightId(leftId)
  }

  return (
    <>
      <PageIntro title={t('compare.title')} lead={t('compare.lead')} />

      <Container className="border-b border-rule py-8">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-end">
          <SpecimenPicker
            label={t('compare.specimenA')}
            value={leftId}
            excludeId={rightId}
            onChange={setLeftId}
            specimens={specimens}
          />
          <button
            type="button"
            onClick={swap}
            className="ff-meta min-h-11 border border-rule px-4 text-forest transition-colors hover:bg-surface"
          >
            {t('compare.swap')}
          </button>
          <SpecimenPicker
            label={t('compare.specimenB')}
            value={rightId}
            excludeId={leftId}
            onChange={setRightId}
            specimens={specimens}
          />
        </div>
        <p className="mt-4 text-sm text-ink-muted">{t('compare.hint')}</p>
      </Container>

      <Container className="py-10 md:py-14">
        {left && right ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <CompareColumn specimen={left} />
            <CompareColumn specimen={right} />
          </div>
        ) : (
          <p className="text-ink-muted">{t('compare.empty')}</p>
        )}
      </Container>
    </>
  )
}
