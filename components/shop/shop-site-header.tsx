'use client'

import { useEffect } from 'react'
// CapnoLearning menu item is hidden for now; uncomment every "CapnoLearning" block in this file to restore it.
// import { useState } from 'react'
// import { createPortal } from 'react-dom'
// import CapnoLearningSlidesModal from '@/components/capnolearning-slides-modal'
import SiteHeader from '@/components/site-header'
import { BRAND_THEME_CLASS } from '@/components/site-theme'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCart } from '@/context/cart-context'
import { useLanguage, type Language } from '@/context/language-context'

const LANGUAGES: [Language, string][] = [
  ['en', 'English'],
  ['es', 'Español'],
  ['fr', 'Français'],
  ['de', 'Deutsch'],
  ['it', 'Italiano'],
  ['pt', 'Português'],
  ['pt-BR', 'Português BR'],
  ['nl', 'Nederlands'],
  ['pl', 'Polski'],
  ['ru', 'Русский'],
  ['ja', '日本語'],
  ['zh-Hans', '简体中文'],
  ['zh-Hant', '繁體中文'],
  ['ko', '한국어'],
  ['ar', 'العربية'],
  ['he', 'עברית'],
  ['tr', 'Türkçe'],
  ['th', 'ไทย'],
  ['vi', 'Tiếng Việt'],
  ['id', 'Bahasa Indonesia'],
  ['fil', 'Filipino'],
  ['sv', 'Svenska'],
  ['no', 'Norsk'],
  ['da', 'Dansk'],
  ['fi', 'Suomi'],
  ['cs', 'Čeština'],
  ['hu', 'Magyar'],
  ['ro', 'Română'],
  ['bg', 'Български'],
  ['hr', 'Hrvatski'],
  ['el', 'Ελληνικά'],
  ['sk', 'Slovenčina'],
  ['sl', 'Slovenščina'],
]

/** The site header plus the language menu shoppers need. */
export default function ShopSiteHeader() {
  // const [slidesOpen, setSlidesOpen] = useState(false)
  const { distributorDetail } = useCart()
  const { t, language, setLanguage } = useLanguage()

  // Start in the distributor's language until the shopper picks one.
  useEffect(() => {
    if (distributorDetail?.selected_language && !localStorage.getItem('language')) {
      setLanguage(distributorDetail.selected_language)
    }
  }, [distributorDetail?.selected_language])

  return (
    <>
      <SiteHeader
        // extraNav={
        //   <button type="button" onClick={() => setSlidesOpen(true)}>
        //     CapnoLearning
        //   </button>
        // }
        tools={
          <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
            <SelectTrigger className="langselect" aria-label={t('language')}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className={`shop-popover ${BRAND_THEME_CLASS} max-h-64 overflow-y-auto`}>
              {LANGUAGES.map(([code, name]) => (
                <SelectItem key={code} value={code}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />
      {/* {slidesOpen && createPortal(<CapnoLearningSlidesModal onClose={() => setSlidesOpen(false)} />, document.body)} */}
    </>
  )
}
