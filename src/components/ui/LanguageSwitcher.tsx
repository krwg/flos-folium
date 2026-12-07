import { useI18n } from '../../lib/i18n'
import type { Locale } from '../../types'

const options: Locale[] = ['en', 'ru']

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useI18n()

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`.trim()}
      role="group"
      aria-label={t('language.label')}
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          className={`ff-meta min-h-11 px-1 transition-colors duration-300 ${
            locale === option ? 'text-forest' : 'text-ink-faint hover:text-ink'
          }`}
          aria-pressed={locale === option}
        >
          {t(`language.${option}`)}
        </button>
      ))}
    </div>
  )
}
