import { useMemo, useState } from 'react'
import { SpecimenCard } from '../components/specimen/SpecimenCard'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { MetaLabel } from '../components/ui/MetaLabel'
import {
  filterSpecimens,
  getAcquisitionYears,
  getBotanicalFamilies,
  getCollectionStats,
  getStatuses,
} from '../data/collection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../lib/i18n'
import type { SpecimenStatus } from '../types'

const selectClass =
  'min-h-11 w-full border border-rule bg-paper px-3 text-sm text-ink outline-none transition-colors focus:border-forest'

export function CollectionPage() {
  const { t } = useI18n()
  useDocumentTitle(`${t('collection.title')} · Flos & Folium`, {
    description: t('collection.lead'),
    path: '#/collection',
  })

  const stats = getCollectionStats()
  const families = getBotanicalFamilies()
  const years = getAcquisitionYears()
  const statuses = getStatuses()

  const [query, setQuery] = useState('')
  const [family, setFamily] = useState('')
  const [status, setStatus] = useState('')
  const [year, setYear] = useState('')

  const filtered = useMemo(
    () => filterSpecimens({ query, family, status, year }),
    [query, family, status, year],
  )

  const hasFilters = Boolean(query || family || status || year)

  const reset = () => {
    setQuery('')
    setFamily('')
    setStatus('')
    setYear('')
  }

  return (
    <>
      <PageIntro
        title={t('collection.title')}
        lead={t('collection.lead')}
        meta={
          <>
            <MetaLabel
              label={t('labels.inventory')}
              value={String(stats.specimens).padStart(2, '0')}
            />
            <MetaLabel
              label={t('labels.projectStatus')}
              value={t('labels.ongoing')}
            />
          </>
        }
      />

      <Container className="border-b border-rule py-8">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.7fr))]">
          <label className="block">
            <span className="ff-meta mb-2 block">{t('collection.searchLabel')}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('collection.search')}
              className={selectClass}
            />
          </label>

          <label className="block">
            <span className="ff-meta mb-2 block">
              {t('collection.filterFamily')}
            </span>
            <select
              className={selectClass}
              value={family}
              onChange={(event) => setFamily(event.target.value)}
            >
              <option value="">{t('common.all')}</option>
              {families.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="ff-meta mb-2 block">
              {t('collection.filterStatus')}
            </span>
            <select
              className={selectClass}
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">{t('common.all')}</option>
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {t(`status.${item as SpecimenStatus}`)}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="ff-meta mb-2 block">
              {t('collection.filterYear')}
            </span>
            <select
              className={selectClass}
              value={year}
              onChange={(event) => setYear(event.target.value)}
            >
              <option value="">{t('common.all')}</option>
              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="ff-meta">
            {t('collection.results')} {filtered.length} {t('collection.of')}{' '}
            {stats.specimens}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={reset}
              className="ff-meta min-h-11 text-forest transition-opacity hover:opacity-70"
            >
              {t('common.reset')}
            </button>
          ) : null}
        </div>
      </Container>

      <Container className="py-12 md:py-16">
        {filtered.length === 0 ? (
          <p className="max-w-md text-lg text-ink-muted">{t('collection.empty')}</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
            {filtered.map((specimen, index) => (
              <SpecimenCard
                key={specimen.id}
                specimen={specimen}
                featured={index === 0 && !hasFilters}
              />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
