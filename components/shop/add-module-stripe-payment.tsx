'use client'

import { useEffect, useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { loadStripe, Stripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { Button } from '@/components/ui/shop-button'
import { API_URL, SITE_ID } from '@/config'

interface AddModuleStripePaymentProps {
  orderId: string | number
  moduleIds: string[]
  totalPrice: number
  billingAddress: any
  distributorDetail: any
}

// ── Card Form ─────────────────────────────────────────────────────────────────

interface CardFormProps {
  clientSecret: string
  billingAddress: any
  onSuccess: (paymentIntent: any) => Promise<void>
}

function CardForm({ clientSecret, billingAddress, onSuccess }: CardFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return
    setLoading(true)
    setError(null)

    const cardElement = elements.getElement(CardElement)
    if (!cardElement) { setLoading(false); return }

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: {
          name: `${billingAddress?.fname || ''} ${billingAddress?.lname || ''}`.trim(),
          email: billingAddress?.email || '',
          phone: billingAddress?.phone || '',
          address: {
            line1: billingAddress?.address_1 || '',
            line2: billingAddress?.address_2 || '',
            city: billingAddress?.city || '',
            state: billingAddress?.state || '',
            postal_code: billingAddress?.postal || '',
            country: billingAddress?.country || '',
          },
        },
      },
    })

    if (stripeError) {
      setError(stripeError.message || 'Payment failed')
      setLoading(false)
      return
    }

    if (paymentIntent?.status === 'succeeded') {
      await onSuccess(paymentIntent)
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="shop-light rounded-md border border-gray-300 p-3">
        <CardElement
          options={{
            style: {
              base: { fontSize: '16px', color: '#1a1a1a', '::placeholder': { color: '#9ca3af' } },
              invalid: { color: '#dc2626' },
            },
          }}
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button
        type="submit"
        disabled={!stripe || loading}
        className="w-full cursor-pointer bg-brand text-white hover:bg-brand-dark"
      >
        {loading ? 'Processing...' : 'Pay Now'}
      </Button>
    </form>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function AddModuleStripePayment({
  orderId,
  moduleIds,
  totalPrice,
  billingAddress,
  distributorDetail,
}: AddModuleStripePaymentProps) {
  const [stripePromise, setStripePromise] = useState<Promise<Stripe | null> | null>(null)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  // Load Stripe SDK
  useEffect(() => {
    if (!distributorDetail?.stripe_publishable_key) return
    setStripePromise(loadStripe(distributorDetail.stripe_publishable_key))
  }, [distributorDetail?.stripe_publishable_key])

  // Create PaymentIntent
  useEffect(() => {
    if (totalPrice <= 0 || !SITE_ID) return
    setLoading(true)
    setLoadError(null)
    fetch(`${API_URL}/create-payment-intent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: totalPrice, currency: distributorDetail?.selected_currency || 'USD', site_id: SITE_ID }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.status && d.clientSecret) setClientSecret(d.clientSecret)
        else setLoadError(d.message || 'Failed to initialize payment')
      })
      .catch(() => setLoadError('Failed to initialize payment'))
      .finally(() => setLoading(false))
  }, [totalPrice])

  const handleSuccess = async (paymentIntent: any) => {
    setProcessing(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/distributor/order/add-modules`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: orderId,
          transaction_id: paymentIntent.id,
          transaction_body: JSON.stringify(paymentIntent),
          module_ids: moduleIds,
          total_price: totalPrice,
        }),
      })
      const data = await res.json()
      if (!data.status) throw new Error(data.message || 'Failed to add modules')
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Failed to add modules')
    } finally {
      setProcessing(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-2 py-6 text-center">
        <CheckCircle className="w-10 h-10 text-green-500" />
        <p className="font-semibold text-gray-900">Modules Added Successfully!</p>
        <p className="text-sm text-gray-500">Your new modules have been added to your order.</p>
      </div>
    )
  }

  if (loadError) {
    return <p className="text-sm text-red-600">{loadError}</p>
  }

  if (loading || !stripePromise || !clientSecret) {
    return <Button disabled className="w-full">Loading Stripe...</Button>
  }

  return (
    <div>
      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2 mb-3">
          {error}
        </p>
      )}
      {processing && (
        <p className="text-sm text-center text-gray-500 mb-3">Processing payment...</p>
      )}
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <CardForm
          clientSecret={clientSecret}
          billingAddress={billingAddress}
          onSuccess={handleSuccess}
        />
      </Elements>
    </div>
  )
}
