import { BotanicalStatement } from '../components/home/BotanicalStatement'
import { CollectionOverview } from '../components/home/CollectionOverview'
import { FeaturedSpecimens } from '../components/home/FeaturedSpecimens'
import { Hero } from '../components/home/Hero'
import { LatestObservations } from '../components/home/LatestObservations'
import { useI18n } from '../lib/i18n'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function HomePage() {
  const { t } = useI18n()
  useDocumentTitle(t('meta.siteTitle'))

  return (
    <>
      <Hero />
      <CollectionOverview />
      <FeaturedSpecimens />
      <LatestObservations />
      <BotanicalStatement />
    </>
  )
}
