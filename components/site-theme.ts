import { Manrope, Newsreader } from 'next/font/google'

const newsreader = Newsreader({ subsets: ['latin'], axes: ['opsz'], variable: '--font-newsreader' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

/** Brand colours and fonts, shared by the landing page and the header. */
export const BRAND_THEME_CLASS = `io-theme ${newsreader.variable} ${manrope.variable}`

export const SHOP_HREF = '/shopping'

export const NAV = [
  { href: '/', label: 'CapnoGO®' },
  { href: SHOP_HREF, label: 'Shop' },
  { href: '/#interviews', label: 'Videos' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]
