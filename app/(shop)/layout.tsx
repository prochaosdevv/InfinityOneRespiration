
import '@/components/shop/shop-brand.css'
import { Toaster } from '@/components/ui/toaster'

export default function ShopLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Toaster />
      {children}
    </>
  )
}
