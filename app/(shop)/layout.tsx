import '@/components/site-header.css'
import '@/components/shop/shop-brand.css'
import { BRAND_THEME_CLASS } from '@/components/site-theme'
import { Toaster } from '@/components/ui/toaster'

export default function ShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className={`shop-theme ${BRAND_THEME_CLASS}`}>
      <Toaster />
      {children}
    </div>
  )
}
