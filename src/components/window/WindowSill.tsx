import { useMemo, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { assetPath } from '../../lib/assets'
import { useI18n } from '../../lib/i18n'
import type { Specimen } from '../../types'
import { MetaLabel } from '../ui/MetaLabel'

type WindowSillProps = {
  specimens: Specimen[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function WindowSill({
  specimens,
  selectedId,
  onSelect,
}: WindowSillProps) {
  const { t, localize } = useI18n()
  const selected = specimens.find((item) => item.id === selectedId) ?? null

  const potCenters = useMemo(() => {
    const count = Math.max(specimens.length, 1)
    const start = 18
    const end = 82
    const step = count === 1 ? 0 : (end - start) / (count - 1)
    return specimens.map((specimen, index) => ({
      specimen,
      x: start + step * index,
    }))
  }, [specimens])

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    if (!specimens.length) return
    const currentIndex = Math.max(
      0,
      specimens.findIndex((item) => item.id === selectedId),
    )

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = specimens[(currentIndex + 1) % specimens.length]
      onSelect(next.id)
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next =
        specimens[(currentIndex - 1 + specimens.length) % specimens.length]
      onSelect(next.id)
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-start">
      <div>
        <svg
          viewBox="0 0 1000 560"
          role="listbox"
          aria-label={t('window.schematic')}
          aria-activedescendant={selectedId ? `pot-${selectedId}` : undefined}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="w-full border border-rule bg-surface outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <rect width="1000" height="560" fill="#F5F3EC" />
          <rect x="70" y="40" width="860" height="320" fill="#E4EADF" stroke="#DCD9CE" />
          <line x1="500" y1="40" x2="500" y2="360" stroke="#DCD9CE" />
          <line x1="70" y1="200" x2="930" y2="200" stroke="#DCD9CE" />
          <path d="M70 360 H930 V470 H70 Z" fill="#EFEBE2" stroke="#DCD9CE" />

          {potCenters.map(({ specimen, x }) => {
            const active = specimen.id === selectedId
            return (
              <g
                key={specimen.id}
                id={`pot-${specimen.id}`}
                role="option"
                aria-selected={active}
                tabIndex={-1}
                className="cursor-pointer"
                onClick={() => onSelect(specimen.id)}
              >
                <title>
                  {specimen.accessionNumber}: {specimen.scientificName}
                </title>
                <path
                  d={`M${x - 28} 420 h56 l8 42 h-72 z`}
                  fill="#FFFFFF"
                  stroke={active ? '#344C3B' : '#DCD9CE'}
                  strokeWidth={active ? 2.5 : 1.5}
                />
                <path
                  d={`M${x} 420 C${x - 10} 370 ${x - 28} 330 ${x - 8} 280 C${x + 8} 320 ${x + 24} 350 ${x + 10} 400 C${x + 28} 360 ${x + 18} 410 ${x} 420`}
                  fill="none"
                  stroke={active ? '#344C3B' : '#87957C'}
                  strokeWidth={active ? 2.4 : 1.8}
                  strokeLinecap="round"
                />
                {active ? (
                  <circle
                    cx={x}
                    cy={250}
                    r="4"
                    fill="#344C3B"
                  />
                ) : null}
              </g>
            )
          })}
        </svg>
        <p className="ff-meta mt-3">{t('window.keyboardHint')}</p>
      </div>

      <aside className="border border-rule bg-paper p-6 md:p-8">
        {selected ? (
          <div className="space-y-5">
            <MetaLabel
              label={t('labels.specimen')}
              value={selected.accessionNumber}
            />
            <div>
              <h2 className="ff-display text-3xl italic text-ink">
                {selected.scientificName}
              </h2>
              <p className="mt-2 text-ink-muted">
                {localize(selected.commonName)}
              </p>
            </div>
            {selected.location ? (
              <MetaLabel
                label={t('specimen.position')}
                value={String(selected.location.position).padStart(2, '0')}
              />
            ) : null}
            <img
              src={assetPath(selected.images.cover)}
              alt=""
              className="aspect-[4/5] w-full border border-rule object-cover"
            />
            <Link
              to={`/collection/${selected.slug}`}
              className="inline-flex min-h-11 items-center text-sm text-forest no-underline hover:text-ink"
            >
              {t('window.openArchive')}
            </Link>
          </div>
        ) : (
          <p className="text-ink-muted">{t('window.selectHint')}</p>
        )}
      </aside>
    </div>
  )
}
