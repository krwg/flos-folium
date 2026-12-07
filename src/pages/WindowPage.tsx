import { useState } from 'react'
import { WindowSill } from '../components/window/WindowSill'
import { Container } from '../components/layout/Container'
import { PageIntro } from '../components/layout/PageIntro'
import { MetaLabel } from '../components/ui/MetaLabel'
import { getWindowSpecimens, windowMeta } from '../data/collection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatArchiveDate } from '../lib/format'
import { useI18n } from '../lib/i18n'

export function WindowPage() {
  const { t, localize, locale } = useI18n()
  useDocumentTitle(`${t('window.title')} · Flos & Folium`, {
    description: t('window.lead'),
    path: '#/window',
  })

  const specimens = getWindowSpecimens()
  const [selectedId, setSelectedId] = useState<string | null>(
    specimens[0]?.id ?? null,
  )

  return (
    <>
      <PageIntro
        title={t('window.title')}
        lead={t('window.lead')}
        meta={
          <>
            <MetaLabel
              label={t('window.orientation')}
              value={localize(windowMeta.orientation)}
            />
            <MetaLabel
              label={t('window.observed')}
              value={formatArchiveDate(windowMeta.observedAt, locale)}
            />
          </>
        }
      />

      <Container className="border-b border-rule py-6 sm:py-8">
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          <MetaLabel
            label={t('window.light')}
            value={localize(windowMeta.light)}
          />
          <MetaLabel
            label={t('window.place')}
            value={localize(windowMeta.location)}
          />
          <p className="text-sm text-ink-muted md:pt-6">
            {localize(windowMeta.note)}
          </p>
        </div>
      </Container>

      <Container className="py-12 md:py-16">
        <WindowSill
          specimens={specimens}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </Container>
    </>
  )
}
