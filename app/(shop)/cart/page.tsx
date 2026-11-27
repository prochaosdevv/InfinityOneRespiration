'use client'

import { useRouter } from 'next/navigation'
import Header from '@/components/header'
import CartView from '@/components/shop/cart-view'

export default function CartPage() {
  const router = useRouter()

  const handleContinueShopping = () => {
    router.push('/shopping')
  }

  const handleCheckout = () => {
    router.push('/place-order')
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-[var(--site-header-height,6.25rem)]">
      <Header />
      <CartView
        onCheckout={handleCheckout}
        onContinueShopping={handleContinueShopping}
      />
    </main>
  )
}
