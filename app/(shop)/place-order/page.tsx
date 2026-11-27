'use client'

import { useRouter } from 'next/navigation'
import Header from '@/components/header'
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
    <main className="min-h-screen bg-gray-50 pt-[var(--site-header-height,6.25rem)]">
      <Header />
      <MollieReturnHandler />
      <Checkout
        onPlaceOrder={handlePlaceOrder}
        onBack={handleBack}
      />
    </main>
  )
}
