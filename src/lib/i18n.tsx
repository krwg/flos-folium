import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import en from '../locales/en.json'
import ru from '../locales/ru.json'
import type { Locale, LocalizedString } from '../types'

const dictionaries = { en, ru } as const

type Dictionary = typeof en
type NestedKeyOf<T, Prefix extends string = ''> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? NestedKeyOf<T[K], `${Prefix}${K}.`>
        : `${Prefix}${K}`
    }[keyof T & string]
  : never

export type TranslationKey = NestedKeyOf<Dictionary>

const STORAGE_KEY = 'ff-locale'

type I18nContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey) => string
  localize: (value: LocalizedString) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

function readNested(dictionary: Dictionary, key: string): string {
  const parts = key.split('.')
  let current: unknown = dictionary

  for (const part of parts) {
    if (typeof current !== 'object' || current === null || !(part in current)) {
      return key
    }
    current = (current as Record<string, unknown>)[part]
  }

  return typeof current === 'string' ? current : key
}

function resolveInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'en' || stored === 'ru') return stored
  const languages = window.navigator.languages?.length
    ? window.navigator.languages
    : [window.navigator.language]
  if (languages.some((value) => value.toLowerCase().startsWith('ru'))) {
    return 'ru'
  }
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
  }, [])

  const t = useCallback(
    (key: TranslationKey) => readNested(dictionaries[locale], key),
    [locale],
  )

  const localize = useCallback(
    (value: LocalizedString) => value[locale],
    [locale],
  )

  const value = useMemo(
    () => ({ locale, setLocale, t, localize }),
    [locale, setLocale, t, localize],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return context
}
