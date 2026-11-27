'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import CapnoLearningSlidesModal from '@/components/capnolearning-slides-modal'
import { usePathname } from 'next/navigation'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// Route prefixes for the ported shop pages (the app/(shop) route group) —
// View Cart only makes sense once someone's actually in the shop flow.
const SHOP_ROUTE_PREFIXES = ['/shopping', '/cart', '/place-order', '/order-confirmation', '/view-order', '/success']

const navLinks = [
  // { href: '/home', labelKey: 'nav_home', external: false, forceReload: false },
  { href: '/', labelKey: 'nav_shop', external: false, forceReload: false },
  // Subscribe embeds a third-party widget script that only initializes on a genuine page load,
  // not a client-side route change, so it's forced to a full navigation here.
  // { href: '/subscribe', labelKey: 'nav_subscribe', external: false, forceReload: true },
  // { href: 'https://capno.us/6512bd43d9caa6e02c990b0a82652dca', labelKey: 'nav_support', external: true, forceReload: false },
  // { href: '/contact', labelKey: 'nav_contact', external: false, forceReload: false },
]

export default function Header() {
  const [slidesOpen, setSlidesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const hasHomeHero = pathname === '/home'
  const isShopRoute = pathname === '/' || SHOP_ROUTE_PREFIXES.some((prefix) => pathname?.startsWith(prefix))
  const { items, distributorDetail } = useCart()
  const { t, language, setLanguage } = useLanguage()
  const cartCount = items?.length || 0
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {

    if (
      distributorDetail?.selected_language &&
      !localStorage.getItem('language')
    ) {
      setLanguage(distributorDetail.selected_language)
    }
  }, [distributorDetail?.selected_language])

  useEffect(() => {
    if (!hasHomeHero) return
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [hasHomeHero])

  // Non-home pages offset their content by `--site-header-height` instead of a
  // hardcoded padding, since the mobile menu changes
  // this fixed header's actual rendered height.
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const setHeightVar = () => {
      document.documentElement.style.setProperty('--site-header-height', `${el.offsetHeight}px`)
    }
    setHeightVar()
    const observer = new ResizeObserver(setHeightVar)
    observer.observe(el)
    return () => observer.disconnect()
  }, [menuOpen])

  const transparent = hasHomeHero && !scrolled

  const openSlides = () => {
    setMenuOpen(false)
    setSlidesOpen(true)
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
         transparent
          ? 'bg-transparent border-transparent'
          : 'backdrop-blur-md bg-white/60 border-b border-transparent shadow-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* <Link href="/" className="shrink-0">
          <p className={`text-lg text-black font-bold tracking-wide transition ${transparent ? 'text-black' : 'text-gray-900'}`}>
            BETTER PHYSIOLOGY LTD.
          </p>
          <p className={`text-xs transition ${transparent ? 'text-black' : 'text-gray-500'}`}>
            Santa Fe, New Mexico USA
          </p> 
        </Link>*/}

           <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <h3 className="text-lg font-bold text-black uppercase">Infinity One Respiration</h3>
            {/* <Image
              src="/bp_logo.svg"
              alt="CapnoGO"
              width={220}
              height={50}
              priority
              className={`h-12 w-60 sm:w-80 z-10 transition`}
            /> */}
          </div>

        </Link>

        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
     <button type="button" onClick={openSlides} className="cursor-pointer text-sm font-semibold uppercase tracking-wide text-gray-800 hover:text-black">
            CapnoLearning
          </button>

          {navLinks.map((link) => {
            const className = `text-sm font-semibold tracking-wide transition ${
              transparent ? 'text-black hover:text-black' : 'text-gray-800 hover:text-black'
            }`
            if (link.forceReload) {
              return (
                <a key={link.labelKey} href={link.href} className={className}>
                  {t(link.labelKey).toUpperCase()}
                </a>
              )
            }
            return (
              <Link
                key={link.labelKey}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={className}
              >
                {t(link.labelKey).toUpperCase()}
              </Link>
            )
          })}

          
          {isShopRoute && (
            <Link
              href="/cart"
              aria-label="View cart"
              className={`relative flex items-center gap-2 text-sm font-semibold tracking-wide transition ${
                transparent ? 'text-black hover:text-black' : 'text-gray-800 hover:text-black'
              }`}
            >
              <ShoppingCart className="size-5" />
              {t('view_cart').toUpperCase()}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          <Select value={language} onValueChange={(value: any) => setLanguage(value)}>
            <SelectTrigger className="w-auto h-8 border-gray-200 text-sm rounded-md hover:border-brand/40 transition-colors  focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-gray-200 shadow-none">
              <span className="flex items-center gap-2 min-w-0 overflow-hidden">
                {/* <span className="text-gray-500 font-medium whitespace-nowrap">
                  {t('language')}
                </span> */}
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

        <div className="flex items-center gap-3 lg:hidden">
          {isShopRoute && (
            <Link href="/cart" aria-label="View cart" className={`relative p-2 transition ${transparent ? 'text-black' : 'text-gray-800'}`}>
              <ShoppingCart className="size-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className={`p-2 transition ${transparent ? 'text-black' : 'text-gray-800'}`}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          {navLinks.map((link) => {
            const className = 'block text-sm font-semibold tracking-wide text-gray-800 hover:text-black transition'
            if (link.forceReload) {
              return (
                <a key={link.labelKey} href={link.href} onClick={() => setMenuOpen(false)} className={className}>
                  {t(link.labelKey).toUpperCase()}
                </a>
              )
            }
            return (
              <Link
                key={link.labelKey}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMenuOpen(false)}
                className={className}
              >
                {t(link.labelKey).toUpperCase()}
              </Link>
            )
          })}

          <button type="button" onClick={openSlides} className="block cursor-pointer text-sm font-semibold uppercase tracking-wide text-gray-800 hover:text-black">
            CapnoLearning Slides
          </button>

          <Select value={language} onValueChange={(value: any) => setLanguage(value)}>
            <SelectTrigger className="w-full h-9 border-gray-200 text-sm rounded-md">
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
      )}
      {slidesOpen && createPortal(
        <CapnoLearningSlidesModal onClose={() => setSlidesOpen(false)} />,
        document.body,
      )}
    </header>
  )
}
