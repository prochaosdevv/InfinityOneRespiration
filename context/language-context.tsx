'use client'

import React, { createContext, useContext, useState, useEffect, useLayoutEffect, ReactNode } from 'react'
import en from '@/locales/en.json'
import es from '@/locales/es.json'
import fr from '@/locales/fr.json'
import de from '@/locales/de.json'
import it from '@/locales/it.json'
import pt from '@/locales/pt.json'
import ptBR from '@/locales/pt-BR.json'
import nl from '@/locales/nl.json'
import pl from '@/locales/pl.json'
import ru from '@/locales/ru.json'
import ja from '@/locales/ja.json'
import zhHans from '@/locales/zh-Hans.json'
import zhHant from '@/locales/zh-Hant.json'
import ko from '@/locales/ko.json'
import ar from '@/locales/ar.json'
import he from '@/locales/he.json'
import tr from '@/locales/tr.json'
import th from '@/locales/th.json'
import vi from '@/locales/vi.json'
import id from '@/locales/id.json'
import fil from '@/locales/fil.json'
import sv from '@/locales/sv.json'
import no from '@/locales/no.json'
import da from '@/locales/da.json'
import fi from '@/locales/fi.json'
import cs from '@/locales/cs.json'
import hu from '@/locales/hu.json'
import ro from '@/locales/ro.json'
import bg from '@/locales/bg.json'
import hr from '@/locales/hr.json'
import el from '@/locales/el.json'
import sk from '@/locales/sk.json'
import sl from '@/locales/sl.json'

export type Language =
  | 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'pt-BR'
  | 'nl' | 'pl' | 'ru' | 'ja' | 'zh-Hans' | 'zh-Hant'
  | 'ko' | 'ar' | 'he' | 'tr' | 'th' | 'vi' | 'id'
  | 'fil' | 'sv' | 'no' | 'da' | 'fi' | 'cs' | 'hu'
  | 'ro' | 'bg' | 'hr' | 'el' | 'sk' | 'sl'

const translations: Record<Language, Record<string, string>> = {
  en,
  es,
  fr,
  de,
  it,
  pt,
  'pt-BR': ptBR,
  nl,
  pl,
  ru,
  ja,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ko,
  ar,
  he,
  tr,
  th,
  vi,
  id,
  fil,
  sv,
  no,
  da,
  fi,
  cs,
  hu,
  ro,
  bg,
  hr,
  el,
  sk,
  sl,
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
})

// On the client, resolve the saved language before the browser paints so the
// header never flashes English first — useEffect would apply it a frame too
// late. Falls back to plain useEffect during SSR, where layout effects warn.
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useIsomorphicLayoutEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language | null
    if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    if (translations[lang]) {
      setLanguageState(lang)
      localStorage.setItem('language', lang)
    }
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
