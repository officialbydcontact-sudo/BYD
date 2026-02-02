import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { t as tFn, type Translations } from '../translations'

export type Locale =
  | 'en'
  | 'de'
  | 'en-SG'
  | 'es'
  | 'fr'
  | 'pt'
  | 'ru'
  | 'it'
  | 'ja'
  | 'zh-TW'
  | 'zh-CN'
  | 'ko'
  | 'zh-HK'

const STORAGE_KEY = 'byd-giveaway-locale'

const defaultLocale: Locale = 'en'

function getStoredLocale(): Locale {
  if (typeof window === 'undefined') return defaultLocale
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && isValidLocale(stored)) return stored as Locale
  } catch {
    // ignore
  }
  return defaultLocale
}

const VALID_LOCALES: Locale[] = ['en', 'de', 'en-SG', 'es', 'fr', 'pt', 'ru', 'it', 'ja', 'zh-TW', 'zh-CN', 'ko', 'zh-HK']

function isValidLocale(value: string): value is Locale {
  return VALID_LOCALES.includes(value as Locale)
}

interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setLocaleState(getStoredLocale())
    setHydrated(true)
  }, [])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }, [])

  const value = hydrated ? { locale, setLocale } : { locale: defaultLocale, setLocale }

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}

export function useT() {
  const { locale } = useLocale()
  return (key: keyof Translations, replace?: Record<string, string>) => tFn(locale, key, replace)
}
