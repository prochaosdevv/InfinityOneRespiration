'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import CartDrawer from '@/components/shop/cart-drawer'
import { useCart } from '@/context/cart-context'
import { BRAND_THEME_CLASS, NAV } from '@/components/site-theme'
import './site-header.css'

/** Header used on the landing page and, via ShopSiteHeader, on every shop page. */
export default function SiteHeader({ extraNav, tools }: { extraNav?: ReactNode; tools?: ReactNode }) {
  const { items, setCartOpen } = useCart()
  const pathname = usePathname()
  const router = useRouter()

  // Checkout computes its totals up front, so leave it before letting the cart be edited.
  const openCart = () => (pathname === '/place-order' ? router.push('/cart') : setCartOpen(true))

  return (
    <header className={`sitenav ${BRAND_THEME_CLASS}`}>
      <div className="sitenav-in">
        <Link className="logo" href="/#top" aria-label="Infinity One Respiration home">
          <span className="logo-mark">∞</span>
          <span>
            <b>Infinity One Respiration</b>
            <small>CapnoGO® · Santa Fe, NM</small>
          </span>
        </Link>
        <nav className="navlinks" aria-label="Site">
          {extraNav}
          {NAV.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        {tools}
        <button type="button" className="cartbtn" onClick={openCart}>
          Cart <span>{items?.length || 0}</span>
        </button>
      </div>
      <CartDrawer />
    </header>
  )
}
