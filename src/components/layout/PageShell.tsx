import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useI18n } from '../../lib/i18n'
import { JsonLd } from '../seo/JsonLd'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function PageShell({ children }: { children: ReactNode }) {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const { t } = useI18n()

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-3 focus:text-sm focus:text-ink"
      >
        {t('meta.skipToContent')}
      </a>
      <SiteHeader />
      <motion.main
        id="main"
        key={location.pathname}
        className="flex-1"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        {children}
      </motion.main>
      <SiteFooter />
      <JsonLd />
    </div>
  )
}
