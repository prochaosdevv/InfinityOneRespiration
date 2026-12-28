'use client'

import { useRouter } from 'next/navigation'
import ShopSiteHeader from '@/components/shop/shop-site-header'
import Checkout from '@/components/shop/checkout'
import MollieReturnHandler from '@/components/shop/mollie-return-handler'

export default function PlaceOrderPage() {
  const router = useRouter()

  const handlePlaceOrder = () => {
    router.push('/order-confirmation')
  }

  const handleBack = () => {
    router.push('/cart')
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <ShopSiteHeader />
      <MollieReturnHandler />
      <Checkout
        onPlaceOrder={handlePlaceOrder}
        onBack={handleBack}
      />
    </main>
  )
}
