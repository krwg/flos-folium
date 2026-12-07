import { motion, useReducedMotion } from 'motion/react'
import { assetPath } from '../../lib/assets'
import { useI18n } from '../../lib/i18n'
import { Button } from '../ui/Button'
import { MetaLabel } from '../ui/MetaLabel'
import { Container } from '../layout/Container'

export function Hero() {
  const { t } = useI18n()
  const reduceMotion = useReducedMotion()

  const fade = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: 'easeOut' as const },
        }

  return (
    <section className="border-b border-rule">
      <Container className="grid gap-8 py-10 sm:gap-10 sm:py-12 md:gap-14 md:py-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:py-20">
        <div className="max-w-xl">
          <motion.div {...fade(0.05)} className="space-y-2">
            <p className="ff-meta">{t('home.eyebrow')}</p>
            <p className="ff-meta text-ink-muted">{t('home.established')}</p>
          </motion.div>

          <motion.h1
            {...fade(0.12)}
            className="ff-display mt-6 text-[clamp(2.5rem,11vw,5.75rem)] text-ink sm:mt-8"
          >
            <span className="block">{t('home.headlineLine1')}</span>
            <span className="block italic text-forest">
              {t('home.headlineLine2')}
            </span>
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-6 max-w-md text-base text-ink-muted md:text-lg"
          >
            {t('home.lead')}
          </motion.p>

          <motion.div {...fade(0.28)} className="mt-8 flex flex-wrap gap-3">
            <Button to="/collection">{t('common.viewCollection')}</Button>
            <Button to="/journal" variant="ghost">
              {t('common.viewJournal')}
            </Button>
          </motion.div>
        </div>

        <motion.figure {...fade(0.18)} className="min-w-0">
          <div className="overflow-hidden border border-rule bg-surface">
            <img
              src={assetPath('images/reference/delosperma-echinatum-1.webp')}
              alt={t('home.heroAlt')}
              className="aspect-[8/5] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.015]"
              width={1400}
              height={875}
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <MetaLabel label={t('labels.study')} value="001" />
            <p className="ff-meta pb-0.5">{t('home.heroCaption')}</p>
          </figcaption>
        </motion.figure>
      </Container>
    </section>
  )
}
