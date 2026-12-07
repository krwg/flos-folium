import { BotanicalStatement } from '../components/home/BotanicalStatement'
import { CollectionOverview } from '../components/home/CollectionOverview'
import { FeaturedSpecimens } from '../components/home/FeaturedSpecimens'
import { Hero } from '../components/home/Hero'
import { LatestObservations } from '../components/home/LatestObservations'
import { Reveal } from '../components/motion/Reveal'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../lib/i18n'

export function HomePage() {
  const { t } = useI18n()
  useDocumentTitle(t('meta.siteTitle'), {
    description: t('meta.siteDescription'),
    path: '',
  })

  return (
    <>
      <Hero />
      <Reveal>
        <CollectionOverview />
      </Reveal>
      <Reveal delay={0.05}>
        <FeaturedSpecimens />
      </Reveal>
      <Reveal delay={0.08}>
        <LatestObservations />
      </Reveal>
      <Reveal delay={0.1}>
        <BotanicalStatement />
      </Reveal>
    </>
  )
}
