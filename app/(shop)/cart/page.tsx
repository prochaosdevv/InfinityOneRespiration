'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/cart-context'

// The cart is a side panel, not a page. Links to /cart open the shop with the panel showing.
export default function CartPage() {
  const router = useRouter()
  const { setCartOpen } = useCart()

  useEffect(() => {
    setCartOpen(true)
    router.replace('/shopping')
  }, [])

  return null
}
