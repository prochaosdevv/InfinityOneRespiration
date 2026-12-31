'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import CartDrawer from '@/components/shop/cart-drawer'
import { useCart } from '@/context/cart-context'
import { ActionButton, T, useContent } from '@/components/landing/content'
import { BRAND_THEME_CLASS, NAV } from '@/components/site-theme'
import './site-header.css'

/** Header used on the landing page and, via ShopSiteHeader, on every shop page. */
export default function SiteHeader({ extraNav, tools }: { extraNav?: ReactNode; tools?: ReactNode }) {
  const { items, setCartOpen } = useCart()
  const { plain } = useContent()
  const pathname = usePathname()
  const router = useRouter()

  // Checkout computes its totals up front, so leave it before letting the cart be edited.
  const openCart = () => (pathname === '/place-order' ? router.push('/cart') : setCartOpen(true))

  return (
    <header className={`sitenav ${BRAND_THEME_CLASS}`}>
      <div className="sitenav-in">
        <Link className="logo" href="/#top" aria-label={`${plain('brand.name')} home`}>
          <span className="logo-mark"><T k="brand.mark" /></span>
          <span>
            <b><T k="brand.name" /></b>
            <small><T k="brand.tagline" /></small>
          </span>
        </Link>
        <nav className="navlinks" aria-label="Site">
          {extraNav}
          {NAV.map((l) => (
            <Link key={l.href} href={l.href}>
              <T k={l.text} />
            </Link>
          ))}
        </nav>
        {tools}
        <ActionButton className="cartbtn" onClick={openCart}>
          <T k="nav.cart" /> <span>{items?.length || 0}</span>
        </ActionButton>
      </div>
      <CartDrawer />
    </header>
  )
}
