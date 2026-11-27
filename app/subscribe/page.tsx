'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Header from '@/components/header'
import SubscribeContent from '@/components/subscribe-content'
import Footer from '@/components/footer'
import { useLanguage } from '@/context/language-context'

export default function SubscribePage() {
  const { t } = useLanguage()

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-[calc(var(--site-header-height,6.25rem)+1.5rem)] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-black hover:border-purple-200 transition"
        >
          <ArrowLeft className="size-4" />
          {t('back')}
        </Link>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SubscribeContent />
      </div>
      <Footer />
    </main>
  )
}
