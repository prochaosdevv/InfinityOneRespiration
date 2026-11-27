'use client'

import { useRouter } from 'next/navigation'
import Header from '@/components/header'
import OrderConfirmation from '@/components/shop/order-confirmation'

export default function OrderConfirmationPage() {
  const router = useRouter()

  const handleContinueShopping = () => {
    router.push('/shopping')
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-[var(--site-header-height,6.25rem)]">
      <Header />
      <OrderConfirmation
        onContinueShopping={handleContinueShopping}
      />
    </main>
  )
}
