'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/shop-button'
import { API_URL } from '@/config'

interface AddModulePaypalProps {
  orderId: string | number
  moduleIds: string[]
  totalPrice: number
  billingAddress: any
  shippingAddress: any
  distributorDetail: any
}

export default function AddModulePaypal({
  orderId,
  moduleIds,
  totalPrice,
  billingAddress,
  distributorDetail,
}: AddModulePaypalProps) {
  const paypalRef = useRef<HTMLDivElement | null>(null)
  const [paypalLoaded, setPaypalLoaded] = useState(() => typeof window !== 'undefined' && !!window.paypal)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)

  // Refs so PayPal callbacks always read the latest values without re-mounting buttons
  const totalPriceRef = useRef(totalPrice)
  const moduleIdsRef = useRef(moduleIds)
  const orderIdRef = useRef(orderId)

  useEffect(() => { totalPriceRef.current = totalPrice }, [totalPrice])
  useEffect(() => { moduleIdsRef.current = moduleIds }, [moduleIds])
  useEffect(() => { orderIdRef.current = orderId }, [orderId])

  // Mount PayPal buttons once — only re-mounts if SDK reloads
  useEffect(() => {
    if (!paypalLoaded || !window.paypal || !paypalRef.current) return

    paypalRef.current.innerHTML = ''

    window.paypal
      .Buttons({
        style: { layout: 'vertical', shape: 'rect', label: 'paypal' },

        createOrder: (_data: any, actions: any) => {
          const price = Number(totalPriceRef.current).toFixed(2)
          const count = moduleIdsRef.current.length
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  currency_code: distributorDetail?.selected_currency || 'USD',
                  value: price,
                  breakdown: {
                    item_total: { currency_code: distributorDetail?.selected_currency || 'USD', value: price },
                    shipping: { currency_code: distributorDetail?.selected_currency || 'USD', value: '0.00' },
                    tax_total: { currency_code: distributorDetail?.selected_currency || 'USD', value: '0.00' },
                    discount: { currency_code: distributorDetail?.selected_currency || 'USD', value: '0.00' },
                  },
                },
                items: [
                  {
                    name: `Module Upgrade (${count} module${count !== 1 ? 's' : ''})`,
                    unit_amount: { currency_code: distributorDetail?.selected_currency || 'USD', value: price },
                    quantity: '1',
                  },
                ],
                shipping: {
                  name: {
                    full_name:
                      [billingAddress?.fname, billingAddress?.lname].filter(Boolean).join(' ') ||
                      'Customer',
                  },
                  address: {
                    address_line_1: billingAddress?.address_1 || '',
                    address_line_2: billingAddress?.address_2 || '',
                    admin_area_2: billingAddress?.city || '',
                    admin_area_1: billingAddress?.state || '',
                    postal_code: billingAddress?.postal || '',
                    country_code: billingAddress?.country || 'US',
                  },
                },
              },
            ],
          })
        },

        onApprove: async (_data: any, actions: any) => {
          setProcessing(true)
          setError(null)
          try {
            const details = await actions.order.capture()
            const res = await fetch(`${API_URL}/distributor/order/add-modules`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                order_id: orderIdRef.current,
                transaction_id: details.id,
                transaction_body: JSON.stringify(details),
                module_ids: moduleIdsRef.current,
                total_price: totalPriceRef.current,
              }),
            })
            const data = await res.json()
            if (!data.status) throw new Error(data.message || 'Failed to add modules')
            setSuccess(true)
          } catch (err: any) {
            setError(err.message || 'Payment failed')
          } finally {
            setProcessing(false)
          }
        },

        onError: (err: any) => {
          console.error('PayPal Error:', err)
          setError('PayPal encountered an error. Please try again.')
        },
      })
      .render(paypalRef.current)
  }, [paypalLoaded]) // no totalPrice — refs keep values fresh without re-mounting

  if (success) {
    return (
      <div className="flex flex-col items-center gap-2 py-6 text-center">
        <CheckCircle className="w-10 h-10 text-green-500" />
        <p className="font-semibold text-gray-900">Modules Added Successfully!</p>
        <p className="text-sm text-gray-500">Your new modules have been added to your order.</p>
      </div>
    )
  }

  return (
    <div>
      {!!distributorDetail?.paypal_client_id && (
        <Script
          src={`https://www.paypal.com/sdk/js?client-id=${distributorDetail.paypal_client_id}&currency=${distributorDetail?.selected_currency || 'USD'}&intent=capture`}
          strategy="afterInteractive"
          onLoad={() => setPaypalLoaded(true)}
        />
      )}

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2 mb-3">
          {error}
        </p>
      )}

      {processing && (
        <p className="text-sm text-center text-gray-500 mb-3">Processing payment...</p>
      )}

      <div ref={paypalRef} className="shop-light rounded-md p-3 empty:hidden" />

      {!paypalLoaded && (
        <Button disabled className="w-full">Loading PayPal...</Button>
      )}
    </div>
  )
}
