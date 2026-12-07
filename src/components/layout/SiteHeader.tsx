import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useI18n } from '../../lib/i18n'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { Wordmark } from '../ui/Wordmark'
import { Container } from './Container'

const links = [
  { to: '/', key: 'nav.home' as const, end: true },
  { to: '/collection', key: 'nav.collection' as const },
  { to: '/journal', key: 'nav.journal' as const },
  { to: '/window', key: 'nav.window' as const },
  { to: '/compare', key: 'nav.compare' as const },
  { to: '/about', key: 'nav.about' as const },
]

export function SiteHeader() {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm tracking-[0.04em] transition-colors duration-300 ${
      isActive ? 'text-forest' : 'text-ink-muted hover:text-ink'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b border-rule bg-ivory/95 backdrop-blur-[2px] transition-[padding] duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <Container className="flex items-center justify-between gap-6">
        <Wordmark size="sm" />

        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex" aria-label={t('nav.primary')}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {({ isActive }) => (
                <>
                  {t(link.key)}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-forest transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          className="ff-meta min-h-11 px-1 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t('nav.closeMenu') : t('nav.openMenu')}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden border-t border-rule bg-ivory lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `min-h-11 border-b border-rule-soft py-3 text-base ${
                      isActive ? 'text-forest' : 'text-ink'
                    }`
                  }
                >
                  {t(link.key)}
                </NavLink>
              ))}
              <div className="pt-4">
                <LanguageSwitcher />
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
