import { ArrivalTimeline } from '../components/home/ArrivalTimeline'
import { BotanicalStatement } from '../components/home/BotanicalStatement'
import { CollectionOverview } from '../components/home/CollectionOverview'
import { FamilyAtlas } from '../components/home/FamilyAtlas'
import { FeaturedSpecimens } from '../components/home/FeaturedSpecimens'
import { Hero } from '../components/home/Hero'
import { LatestObservations } from '../components/home/LatestObservations'
import { SeasonNote } from '../components/home/SeasonNote'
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
      <Reveal delay={0.04}>
        <SeasonNote />
      </Reveal>
      <Reveal delay={0.06}>
        <FeaturedSpecimens />
      </Reveal>
      <Reveal delay={0.08}>
        <FamilyAtlas />
      </Reveal>
      <Reveal delay={0.1}>
        <ArrivalTimeline />
      </Reveal>
      <Reveal delay={0.12}>
        <LatestObservations />
      </Reveal>
      <Reveal delay={0.14}>
        <BotanicalStatement />
      </Reveal>
    </>
  )
}
