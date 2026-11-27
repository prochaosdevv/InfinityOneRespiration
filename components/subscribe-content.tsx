'use client'

import { useEffect } from 'react'
import { useLanguage } from '@/context/language-context'

const CTCT_FORM_ID = 'c92f3cf7-5f23-44f7-908c-bf70d551a4f8'
const CTCT_TOKEN = 'e187fae0567eeafcad942f9e5f2ec53a'
const CTCT_WIDGET_SRC = 'https://static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js'

export default function SubscribeContent() {
  const { t } = useLanguage()

  useEffect(() => {
    ;(window as unknown as { _ctct_m?: string })._ctct_m = CTCT_TOKEN

    const script = document.createElement('script')
    script.src = CTCT_WIDGET_SRC
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-3xl font-bold text-black mb-2 text-center">{t('subscribe_heading')}</h2>

      <div className="mx-auto w-full sm:w-[50%]">
        <div className="ctct-inline-form" data-form-id={CTCT_FORM_ID} />
      </div>
    </div>
  )
}
