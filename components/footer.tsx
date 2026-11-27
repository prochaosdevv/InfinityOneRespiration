'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/context/language-context'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
     <div className="text-center text-sm text-gray-500 pt-4 border-t border-gray-800">
            <p>{t('footer_copyright')}</p>
          </div>
      </div>
    </footer>
  )
}
