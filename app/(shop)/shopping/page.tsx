'use client'

import Header from '@/components/header'
import ProductGallery from '@/components/product-gallery'
import ShoppingCartNew from '@/components/shop/shopping-cart-new'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'

export default function ShoppingCartPage() {
  const { distributorDetail } = useCart()
  const { t } = useLanguage()
  const isCustomGateway = distributorDetail?.payment_gateway === 'custom'

  if (isCustomGateway) {
    return (
      <main className="min-h-screen bg-gray-50 pt-[var(--site-header-height,6.25rem)]">
        <Header />
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
          <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center gap-4 max-w-md w-full text-center">
            <div className="text-5xl">🛒</div>
            <h2 className="text-2xl font-semibold text-gray-800">Store not set up yet</h2>
            <p className="text-gray-500 text-base">
              The payment gateway for this store hasn't been configured. Please contact the distributor or check back later.
            </p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-[var(--site-header-height,6.25rem)]">
      <Header />
     
      <ShoppingCartNew />
    </main>
  )
}
