'use client'

import {
  useState,
  useEffect,
  useMemo,
} from 'react'

import {
  useRouter,
} from 'next/navigation'

import {
  loadStripe,
  Stripe,
} from '@stripe/stripe-js'

import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'

import { Button } from '@/components/ui/shop-button'

import { useLanguage } from '@/context/language-context'

import { useCart } from '@/context/cart-context'

import { API_URL, SITE_ID } from '@/config'

// System products that bundle a curated set of modules for free (by
// module_enum, not product.module_id) — kept identical to
// shopping-cart-new.tsx's renderModuleRow so the item details sent to Stripe
// can't disagree with what the shopping cart itself shows as included.
const ADVANCED_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE']
const PROFESSIONAL_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE', 'MANAGEMENT_MODULE', 'TRAINER_MODULE', 'HRV_MODULE']
const GROUP_SYSTEM_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CLIENTS_MODULE', 'GROUP_MODULE', 'MANAGEMENT_MODULE']

// Basic and Reports are bundled with every system, regardless of product.
const isAlwaysIncludedModule = (name: string) => {
  const n = name.toLowerCase().replace(/\s+/g, '')
  return n.includes('basic') || n.includes('report')
}

interface StripePaymentProps {
  orderId: string | null
  newAdd: boolean
  totalAmount: number
  itemTotalAmount: number
  billing_address_info: any
  shipping_address_info: any
  shipping: number
  orderItems: any[]
  shippingNew: string
  orderItemWithModulePrice: any[]
  discountValue?: number
  code?: string
  distributorDetail?: any
  taxAmount?: number
}

interface CardFormProps
  extends StripePaymentProps {
  clientSecret: string
}

function CardForm({
  clientSecret,
  orderId,
  shippingNew,
  discountValue = 0,
  code = '',
  billing_address_info,
  taxAmount = 0,
}: CardFormProps) {
  const stripe = useStripe()

  const elements = useElements()

  const router = useRouter()

  const { t } = useLanguage()

  const { fetchCart } = useCart()

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState<string | null>(null)

  const discountAmount = Number(
    discountValue || 0
  )

  // =========================
  // CONFIRM ORDER
  // =========================

  const confirmOrder = async (
    id: string | null,
    paymentIntent: any
  ) => {
    try {
      const response = await fetch(
        `${API_URL}/distributor/shopping-cart/confirm-order`,
        {
          method: 'PUT',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            order_id: id,

            transaction_body:
              JSON.stringify(
                paymentIntent
              ),

            transaction_id:
              paymentIntent.id,

            shipping_method:
              shippingNew,

            discountCode: code,

            discount:
              discountAmount,

            taxAmount: taxAmount,

            site_id:
              SITE_ID,
          }),
        }
      )

      const data =
        await response.json()

      if (data.status) {
        localStorage.removeItem(
          'user'
        )

        fetchCart()

        router.push(`/view-order/${data?.order_id}`);
      } else {
        setError(
          data.message ||
            t(
              'something_went_wrong'
            )
        )
      }
    } catch (error) {
      console.log(error)

      setError(
        t('something_went_wrong')
      )
    }
  }

  // =========================
  // HANDLE PAYMENT
  // =========================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setLoading(true)

    setError(null)

    const cardElement =
      elements.getElement(
        CardElement
      )

    if (!cardElement) {
      setError(
        'Card element not found'
      )

      setLoading(false)

      return
    }

    const {
      error: stripeError,
      paymentIntent,
    } =
      await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,

            billing_details: {
              name: `${billing_address_info?.fname || ''} ${
                billing_address_info?.lname || ''
              }`.trim(),

              email:
                billing_address_info?.email ||
                '',

              phone:
                billing_address_info?.phone ||
                '',

              address: {
                line1:
                  billing_address_info?.address_1 ||
                  '',

                line2:
                  billing_address_info?.address_2 ||
                  '',

                city:
                  billing_address_info?.city ||
                  '',

                state:
                  billing_address_info?.state ||
                  '',

                postal_code:
                  billing_address_info?.postal ||
                  '',

                country:
                  billing_address_info?.country ||
                  '',
              },
            },
          },
        }
      )

    if (stripeError) {
      setError(
        stripeError.message ||
          t(
            'something_went_wrong'
          )
      )

      setLoading(false)

      return
    }

    if (
      paymentIntent?.status ===
      'succeeded'
    ) {
      await confirmOrder(
        orderId,
        paymentIntent
      )
    }

    setLoading(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div className="shop-light rounded-md border border-gray-300 p-3">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',

                color: '#1a1a1a',

                '::placeholder': {
                  color: '#9ca3af',
                },
              },

              invalid: {
                color: '#dc2626',
              },
            },
          }}
        />
      </div>

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={!stripe || loading}
        className="w-full cursor-pointer bg-brand text-white hover:bg-brand-dark"
      >
        {loading
          ? t('processing') ||
            'Processing...'
          : t('pay_now') ||
            'Pay Now'}
      </Button>
    </form>
  )
}

export default function StripePayment(
  props: StripePaymentProps
) {
  const {
    distributorDetail,
    totalAmount,
    discountValue = 0,
    taxAmount = 0,
    orderItems,
    orderId,
  } = props

  const { t } = useLanguage()

  const [clientSecret, setClientSecret] =
    useState<string | null>(null)

  const [
    stripePromise,
    setStripePromise,
  ] =
    useState<
      Promise<Stripe | null> | null
    >(null)

  const [loadError, setLoadError] =
    useState<string | null>(null)

  const [loading, setLoading] =
    useState(true)

  // =========================
  // ITEM DETAILS (product + add-on modules)
  // =========================

  const [allModules, setAllModules] =
    useState<any[]>([])

  const [modulesLoaded, setModulesLoaded] =
    useState(false)

  const [productDataById, setProductDataById] =
    useState<Record<string, any>>({})

  // Needed to segregate each item's modules into included-vs-addon, the same
  // way shopping-cart-new.tsx does, so only genuine add-ons get their own line.
  useEffect(() => {
    fetch(`${API_URL}/get/all/modules`)
      .then((res) => res.json())
      .then((data) =>
        setAllModules(
          data?.modules || data?.data || data || []
        )
      )
      .catch(() => setAllModules([]))
      .finally(() => setModulesLoaded(true))
  }, [])

  const productIdsNeeded = useMemo(
    () =>
      Array.from(
        new Set(
          orderItems
            .filter((e) => e?.moduleIds)
            .map((e) => String(e.product_id))
        )
      ),
    [orderItems]
  )

  useEffect(() => {
    const missing = productIdsNeeded.filter(
      (pid) => !(pid in productDataById)
    )

    if (missing.length === 0) return

    Promise.all(
      missing.map((pid) =>
        fetch(`${API_URL}/get/product/by/${pid}`)
          .then((res) => res.json())
          .then((data) => [pid, data?.data?.[0] ?? null] as const)
          .catch(() => [pid, null] as const)
      )
    ).then((results) => {
      setProductDataById((prev) => {
        const next = { ...prev }
        results.forEach(([pid, product]) => {
          next[pid] = product
        })
        return next
      })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productIdsNeeded])

  // The payment intent is created once, so hold off until the module/product
  // lookups have settled — otherwise it would be created with a blended,
  // pre-breakdown item list and then again once they resolve.
  const itemsReady =
    modulesLoaded &&
    productIdsNeeded.every((pid) => pid in productDataById)

  // Splits each cart item into its base product line plus one line per
  // add-on module (bundled/included modules never get their own line —
  // their cost is already $0, so they'd just be noise).
  const lineItems = useMemo(() => {
    return orderItems.flatMap((e) => {
      const qty = Number(e?.quantity || 1)
      const productName = e?.product_name || e?.name || 'Product'
      const hasUnitPrice = e?.unit_price != null

      // unit_price is the pure product price (no modules). Without it we
      // can't separate product cost from module cost, so fall back to one
      // line at the blended total rather than risk double-counting modules
      // as both base and add-on.
      const basePrice = hasUnitPrice ? Number(e.unit_price) : Number(e?.total_price || 0) / qty
      const lines: { name: string; unitPrice: number; quantity: number }[] = [
        { name: productName, unitPrice: basePrice, quantity: qty },
      ]

      if (!e?.moduleIds || !hasUnitPrice) return lines

      const moduleIds = String(e.moduleIds).split(',').filter(Boolean).map((s: string) => s.trim())
      const addonPricePerUnit = Math.max(
        0,
        Number(e?.total_price || 0) / qty - Number(e?.unit_price || 0)
      )

      const productId = String(e.product_id)
      const productData = productDataById[productId]
      const bundledIds = productData?.module_id
        ? String(productData.module_id).split(',').map((s: string) => s.trim())
        : []

      const isIncluded = (mod: any) => {
        if (isAlwaysIncludedModule(mod?.name || '')) return true
        if (productId === '133') return PROFESSIONAL_MODULE_ENUMS.includes(mod?.module_enum || '')
        if (productId === '134') return GROUP_SYSTEM_MODULE_ENUMS.includes(mod?.module_enum || '')
        if (productId === '132') return ADVANCED_MODULE_ENUMS.includes(mod?.module_enum || '')
        return bundledIds.includes(String(mod?._id || mod?.id))
      }

      const addonNames: string[] = []
      moduleIds.forEach((id: string) => {
        const mod = allModules.find((m: any) => String(m._id || m.id) === id)
        if (!isIncluded(mod)) addonNames.push(mod?.name || id)
      })

      if (addonNames.length === 0) return lines

      // Split evenly — the API charges every add-on module at the same flat
      // per-unit rate, so this always divides out exactly.
      const perModulePrice = addonPricePerUnit / addonNames.length
      addonNames.forEach((name) => {
        lines.push({ name: `${name}`, unitPrice: perModulePrice, quantity: qty })
      })

      return lines
    })
  }, [orderItems, allModules, productDataById])

  // Stable dependency for the payment-intent effect below — lineItems is a
  // fresh array whenever any of its inputs change identity.
  const lineItemsKey = JSON.stringify(lineItems)

  // =========================
  // CALCULATE TOTAL
  // totalAmount from server already includes product price + shipping
  // =========================

  const grandTotal = Number(
    (
      Number(totalAmount || 0) +
      Number(taxAmount || 0) -
      Number(discountValue || 0)
    ).toFixed(2)
  )

  // =========================
  // LOAD STRIPE
  // =========================

  useEffect(() => {
    if (
      !distributorDetail?.stripe_publishable_key
    ) {
      setLoading(false)

      setLoadError(
        'Stripe key not configured'
      )

      return
    }

    setStripePromise(
      loadStripe(
        distributorDetail.stripe_publishable_key
      )
    )
  }, [
    distributorDetail?.stripe_publishable_key,
  ])

  // =========================
  // CREATE PAYMENT INTENT
  // =========================

  useEffect(() => {
    if (
      grandTotal <= 0 ||
      !SITE_ID
    ) {
      setLoading(false)
      return
    }

    if (!itemsReady) return

    const createPaymentIntent =
      async () => {
        try {
          setLoading(true)

          setLoadError(null)

          setClientSecret(null)

          const response =
            await fetch(
              `${API_URL}/create-payment-intent`,
              {
                method: 'POST',

                headers: {
                  'Content-Type':
                    'application/json',
                },

                body: JSON.stringify({
                  amount: grandTotal,

                  currency:distributorDetail?.selected_currency || 'USD',

                  site_id:
                    SITE_ID,

                  order_id:
                    orderId,

                  items: lineItems,
                }),
              }
            )

          const data =
            await response.json()

          if (
            data.status &&
            data.clientSecret
          ) {
            setClientSecret(
              data.clientSecret
            )
          } else {
            setLoadError(
              data.message ||
                data.error ||
                t(
                  'something_went_wrong'
                )
            )
          }
        } catch (error) {
          console.log(error)

          setLoadError(
            t(
              'something_went_wrong'
            )
          )
        } finally {
          setLoading(false)
        }
      }

    createPaymentIntent()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    grandTotal,
    t,
    itemsReady,
    lineItemsKey,
  ])

  // =========================
  // ERROR
  // =========================

  if (loadError) {
    return (
      <p className="text-sm text-red-600">
        {loadError}
      </p>
    )
  }

  // =========================
  // LOADING
  // =========================

  if (
    loading ||
    !stripePromise ||
    !clientSecret
  ) {
    return (
      <Button
        disabled
        className="w-full"
      >
        {t('loading') ||
          'Loading Stripe...'}
      </Button>
    )
  }

  // =========================
  // RENDER
  // =========================

  return (
    <div className="mt-4">
      <Elements
        stripe={stripePromise}
        options={{
          clientSecret,
        }}
      >
        <CardForm
          {...props}
          clientSecret={clientSecret}
        />
      </Elements>
    </div>
  )
}
