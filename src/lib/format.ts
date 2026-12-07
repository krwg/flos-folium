import type { Locale } from '../types'

export function formatArchiveDate(isoDate: string, locale: Locale = 'en'): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate.replaceAll('-', '.')

  try {
    return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(Date.UTC(year, month - 1, day)))
  } catch {
    return isoDate.replaceAll('-', '.')
  }
}

export function acquisitionYear(isoDate?: string): string | null {
  if (!isoDate) return null
  return isoDate.slice(0, 4)
}
