'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import { API_URL } from '@/config'

const PENDING_ORDER_KEY = 'mollie_pending_order'

// Mollie's checkout is a full-page redirect away and back. When the
// customer returns, the browser does a fresh page load, so Checkout's
// wizard state (checkout/totalAmount/orderId/next) is reset to its initial
// values — which means MolliePayment (gated behind `checkout && totalAmount
// > 0`) never mounts, and its own return-detection effect never runs.
// This component has no such gate: render it unconditionally at the top of
// the checkout page so "did we just come back from Mollie?" is checked on
// every mount, regardless of what step the wizard visually reset to.
export default function MollieReturnHandler() {
  const router = useRouter()
  const { fetchCart } = useCart()
  const { t } = useLanguage()
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const raw = localStorage.getItem(PENDING_ORDER_KEY)
    if (!raw || startedRef.current) return
    startedRef.current = true

    let pending: any
    try {
      pending = JSON.parse(raw)
    } catch (err) {
      console.log(err)
      localStorage.removeItem(PENDING_ORDER_KEY)
      return
    }

    setConfirming(true)
    ;(async () => {
      try {
        const response = await fetch(`${API_URL}/distributor/shopping-cart/confirm-order`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            order_id: pending.orderId,
            transaction_id: pending.paymentId,
            transaction_body: JSON.stringify({ resource: 'payment', id: pending.paymentId, currency: pending.currency }),
            shipping_method: pending.shippingNew || '',
            discountCode: pending.discountCode || '',
            discount: Number(pending.discount || 0),
            taxAmount: Number(pending.taxAmount || 0),
            site_id: pending.site_id,
          }),
        })

        const data = await response.json()
        localStorage.removeItem(PENDING_ORDER_KEY)

        if (data.status) {
          localStorage.removeItem('user')
          fetchCart()
          router.push(`/view-order/${data?.order_id || pending.orderId}`)
        } else {
          setError(data.message || t('something_went_wrong'))
          setConfirming(false)
        }
      } catch (err) {
        console.log(err)
        localStorage.removeItem(PENDING_ORDER_KEY)
        setError(t('something_went_wrong'))
        setConfirming(false)
      }
    })()
  }, [])

  if (confirming) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80">
        <p className="text-sm text-gray-700">{t('loading') || 'Confirming your payment...'}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mx-6 mt-4">
        {error}
      </div>
    )
  }

  return null
}
