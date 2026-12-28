'use client'

import { useRouter } from 'next/navigation'
import ShopSiteHeader from '@/components/shop/shop-site-header'
import OrderConfirmation from '@/components/shop/order-confirmation'

export default function OrderConfirmationPage() {
  const router = useRouter()

  const handleContinueShopping = () => {
    router.push('/shopping')
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <ShopSiteHeader />
      <OrderConfirmation
        onContinueShopping={handleContinueShopping}
      />
    </main>
  )
}
