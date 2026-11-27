// Ported from betterphysiology-shopping-cart's components/Header.tsx.
// Named `Header` (matching the target's site-wide components/header.tsx
// naming convention) even though it lives in its own file — this header is
// shop-specific (cart icon/count, language switcher) and is only ever used
// inside the shop routes; the site-wide header at components/header.tsx is
// untouched and unaffected.
'use client'

import {
  ShoppingCart,
  Megaphone,
  X,
} from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getCurrencySymbol } from '@/lib/shop/currency'

interface HeaderProps {
  onCartClick: () => void
}

export default function Header({ onCartClick }: HeaderProps) {
  const { items, distributorDetail } = useCart()
  const { t, language, setLanguage } = useLanguage()
  const [announcementOpen, setAnnouncementOpen] = useState(false)

  const hasAnnouncement = distributorDetail?.announcement_enabled == '1'

  useEffect(() => {
    // Only apply the distributor's default language for a visitor who hasn't
    // made their own choice yet — otherwise this fires on every page/route
    // change (Header remounts, refetches distributorDetail) and stomps on
    // whatever language the user just manually picked.
    if (
      distributorDetail?.selected_language &&
      !localStorage.getItem('language')
    ) {
      setLanguage(distributorDetail.selected_language)
    }
  }, [distributorDetail?.selected_language])

  return (
    <>
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        {/* Announcement banner — top of header */}
        {hasAnnouncement && (
          <button
            onClick={() => setAnnouncementOpen(true)}
            className="cursor-pointer w-full flex items-center justify-center gap-2.5 px-4 py-2 text-white transition-colors duration-200"
            style={{ backgroundColor: 'black' }}
          >
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <Megaphone className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-sm font-semibold tracking-wide truncate">
              {distributorDetail?.announcement_title}
            </span>
          </button>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap justify-between items-center gap-y-2">
          {/* Logo */}
          <div className="flex items-center gap-3 order-1">
            <Link
              href="/shopping"
              className="flex flex-col leading-none min-w-0"
            >
              {/* <span className="block max-w-[38vw] sm:max-w-none truncate text-[12px] sm:text-lg font-semibold text-black">
                {distributorDetail?.business &&
                distributorDetail.business.toLowerCase() !== 'na'
                  ? distributorDetail.business
                  : t('better_physiology')}
              </span> */}
              <div className="relative">
              
                <Image
                  src="/logo_fav.png"
                  alt="CapnoGO"
                  width={64}
                  height={64}
                  priority
                  className="h-9 w-9 sm:hidden z-10 transition"
                />
                <Image
                  src="/bp_logo.svg"
                  alt="CapnoGO"
                  width={220}
                  height={50}
                  priority
                  className="hidden sm:block h-12 w-80 z-10 transition"
                />
              </div>
            </Link>
          </div>

          <div className="order-3 w-full sm:w-auto sm:order-2 sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 flex flex-col items-center text-center">
            <h1 className="text-lg sm:text-2xl font-bold text-gray-900 tracking-tight leading-none">
              {t('capnogo_shopping_cart')}
            </h1>
            <p className="text-[12px] italic font-semibold text-gray-500">
              {(() => {
                const desc = t('click_product_description')
                const spaceIdx = desc.indexOf(' ')
                if (spaceIdx === -1)
                  return (
                    <span className="underline underline-offset-2">{desc}</span>
                  )
                return (
                  <>
                    <span className="underline underline-offset-2">
                      {desc.slice(0, spaceIdx)}
                    </span>
                    {desc.slice(spaceIdx)}
                  </>
                )
              })()}
            </p>
          </div>

          {/* Header actions */}
          <div className="order-2 sm:order-3 flex items-center gap-2">
            {/* Cart summary */}
            {items && items.length > 0 && (
              <div className="hidden md:flex items-center gap-2 text-sm">
                <span className="text-gray-500">
                  {items.length} {items.length === 1 ? t('item') : t('items')}
                </span>
                <span className="text-black font-bold text-sm">
                  {t('total')}:
                </span>
                <span className="font-bold text-gray-900">
                  {getCurrencySymbol(distributorDetail?.selected_currency)}
                  {items
                    .reduce(
                      (sum: number, item: any) =>
                        sum + Number(item.total_price || 0),
                      0,
                    )
                    .toFixed(2)}
                </span>
              </div>
            )}

            {/* View Cart */}
            <button
              onClick={onCartClick}
              className="cursor-pointer relative flex items-center gap-2 px-2.5 sm:px-4 py-2.5 rounded-xl text-gray-600 hover:text-brand bg-brand/5 transition-all duration-200 group"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              <span className=" sm:inline text-sm font-medium">
                {t('view_cart')}
              </span>
              {items?.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {items?.length}
                </span>
              )}
            </button>

            {/* Language selector */}
            <Select
              value={language}
              onValueChange={(value: any) => setLanguage(value)}
            >
              <SelectTrigger className="w-auto h-10 border-gray-200 text-sm rounded-xl hover:border-brand/40 transition-colors">
                <span className="flex items-center gap-2 min-w-0 overflow-hidden">
                  <span className="text-gray-500 font-medium whitespace-nowrap">
                    {t('language')}
                  </span>
                  <SelectValue />
                </span>
              </SelectTrigger>
              <SelectContent className="max-h-64 overflow-y-auto">
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
                <SelectItem value="it">Italiano</SelectItem>
                <SelectItem value="pt">Português</SelectItem>
                <SelectItem value="pt-BR">Português BR</SelectItem>
                <SelectItem value="nl">Nederlands</SelectItem>
                <SelectItem value="pl">Polski</SelectItem>
                <SelectItem value="ru">Русский</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
                <SelectItem value="zh-Hans">简体中文</SelectItem>
                <SelectItem value="zh-Hant">繁體中文</SelectItem>
                <SelectItem value="ko">한국어</SelectItem>
                <SelectItem value="ar">العربية</SelectItem>
                <SelectItem value="he">עברית</SelectItem>
                <SelectItem value="tr">Türkçe</SelectItem>
                <SelectItem value="th">ไทย</SelectItem>
                <SelectItem value="vi">Tiếng Việt</SelectItem>
                <SelectItem value="id">Bahasa Indonesia</SelectItem>
                <SelectItem value="fil">Filipino</SelectItem>
                <SelectItem value="sv">Svenska</SelectItem>
                <SelectItem value="no">Norsk</SelectItem>
                <SelectItem value="da">Dansk</SelectItem>
                <SelectItem value="fi">Suomi</SelectItem>
                <SelectItem value="cs">Čeština</SelectItem>
                <SelectItem value="hu">Magyar</SelectItem>
                <SelectItem value="ro">Română</SelectItem>
                <SelectItem value="bg">Български</SelectItem>
                <SelectItem value="hr">Hrvatski</SelectItem>
                <SelectItem value="el">Ελληνικά</SelectItem>
                <SelectItem value="sk">Slovenčina</SelectItem>
                <SelectItem value="sl">Slovenščina</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Announcement Modal */}
      {announcementOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setAnnouncementOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Black top bar */}
            <div className="bg-black px-6 py-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Megaphone className="w-3.5 h-3.5 flex-shrink-0 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t('announcement')}
                  </p>
                  <h2 className="text-base font-bold text-white leading-snug">
                    {distributorDetail?.announcement_title}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setAnnouncementOpen(false)}
                className="cursor-pointer flex-shrink-0 p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {distributorDetail?.announcement_desc}
              </p>
            </div>

            {/* Footer */}
            <div className="px-6 pb-5 flex justify-end">
              <button
                onClick={() => setAnnouncementOpen(false)}
                className="cursor-pointer px-5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white font-semibold text-sm transition-colors"
              >
                {t('got_it')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
