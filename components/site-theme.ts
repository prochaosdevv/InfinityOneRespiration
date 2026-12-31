import { Manrope, Newsreader } from 'next/font/google'

const newsreader = Newsreader({ subsets: ['latin'], axes: ['opsz'], variable: '--font-newsreader' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

/** Brand colours and fonts, shared by the landing page and the header. */
export const BRAND_THEME_CLASS = `io-theme ${newsreader.variable} ${manrope.variable}`

export const SHOP_HREF = '/shopping'

export const NAV: { href: string; text: string }[] = [
  { href: '/', text: 'nav.home' },
  { href: SHOP_HREF, text: 'nav.shop' },
  { href: '/#interviews', text: 'nav.videos' },
  { href: '/#about', text: 'nav.about' },
  { href: '/#contact', text: 'nav.contact' },
]
