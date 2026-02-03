import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { pt } from '@/i18n/translations/pt'
import { en } from '@/i18n/translations/en'

export type Locale = 'pt' | 'en'

const translations: Record<Locale, typeof pt> = { pt, en }

type TranslationKeys = typeof pt

const LanguageContext = createContext<{
  t: TranslationKeys
  locale: Locale
  setLocale: (locale: Locale) => void
} | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt')
  const t = useMemo(() => translations[locale], [locale])
  const setLocale = useCallback((next: Locale) => setLocaleState(next), [])

  const value = useMemo(
    () => ({ t, locale, setLocale }),
    [t, locale, setLocale],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
