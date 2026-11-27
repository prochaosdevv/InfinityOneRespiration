'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/shop-button'
import { useLanguage } from '@/context/language-context'
import { API_URL, SITE_ID } from '@/config'

const ADVANCED_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE']
const PROFESSIONAL_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE', 'MANAGEMENT_MODULE', 'TRAINER_MODULE', 'HRV_MODULE']
const GROUP_SYSTEM_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CLIENTS_MODULE', 'GROUP_MODULE', 'MANAGEMENT_MODULE']

// Basic and Reports are bundled with every system, regardless of product.
const isAlwaysIncludedModule = (name: string) => {
  const n = name.toLowerCase().replace(/\s+/g, '')
  return n.includes('basic') || n.includes('report')
}

interface MolliePaymentProps {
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

const PENDING_ORDER_KEY = 'mollie_pending_order'

// This component only creates the Mollie payment and stashes what
// confirm-order will need in localStorage. Detecting "we're back from
// Mollie" and calling confirm-order is handled by MollieReturnHandler,
// mounted unconditionally at the top of the checkout page — this component
// is gated behind the wizard's `checkout` step state, which resets on the
// full-page reload that a Mollie redirect causes, so it can't be trusted to
// still be mounted when the customer returns.
export default function MolliePayment({
  orderId,
  totalAmount,
  discountValue = 0,
  code = '',
  shippingNew,
  distributorDetail,
  taxAmount = 0,
  orderItems,
}: MolliePaymentProps) {
  const { t } = useLanguage()

  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [allModules, setAllModules] = useState<any[]>([])
  const [modulesLoaded, setModulesLoaded] = useState(false)
  const [productDataById, setProductDataById] = useState<Record<string, any>>({})

  // Needed to segregate each item's modules into included-vs-addon, the same
  // way shopping-cart-new.tsx does, so only genuine add-ons get their own line.
  useEffect(() => {
    fetch(`${API_URL}/get/all/modules`)
      .then((res) => res.json())
      .then((data) => setAllModules(data?.modules || data?.data || data || []))
      .catch(() => setAllModules([]))
      .finally(() => setModulesLoaded(true))
  }, [])

  const productIdsNeeded = useMemo(
    () =>
      Array.from(
        new Set(orderItems.filter((e) => e?.moduleIds).map((e) => String(e.product_id)))
      ),
    [orderItems]
  )

  useEffect(() => {
    const missing = productIdsNeeded.filter((pid) => !(pid in productDataById))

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

  // The Mollie payment is created once (and stashed for the return redirect),
  // so hold off until the module/product lookups have settled — otherwise it
  // would be created with a blended, pre-breakdown item list.
  const itemsReady =
    modulesLoaded && productIdsNeeded.every((pid) => pid in productDataById)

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

  // Stable dependency for the create-payment effect below — lineItems is a
  // fresh array whenever any of its inputs change identity.
  const lineItemsKey = JSON.stringify(lineItems)

  const discountAmount = Number(discountValue || 0)

  // totalAmount from server already includes product price + shipping
  const grandTotal = Number(
    (Number(totalAmount || 0) + Number(taxAmount || 0) - discountAmount).toFixed(2)
  )

  // =========================
  // CREATE PAYMENT
  // =========================

  useEffect(() => {
    if (localStorage.getItem(PENDING_ORDER_KEY)) return
    if (grandTotal <= 0 || !orderId || !SITE_ID) {
      setLoading(false)
      return
    }

    if (!itemsReady) return

    const createPayment = async () => {
      try {
        setLoading(true)
        setError(null)
        setCheckoutUrl(null)

        const res = await fetch(`${API_URL}/create-mollie-payment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: grandTotal,
            currency: distributorDetail?.selected_currency,
            order_id: orderId,
            site_id: SITE_ID,
            items: lineItems,
          }),
        })

        const data = await res.json()

        if (!res.ok || !data.status) {
          setError(data?.message || t('something_went_wrong'))
          setLoading(false)
          return
        }

        localStorage.setItem(
          PENDING_ORDER_KEY,
          JSON.stringify({
            orderId,
            paymentId: data.paymentId,
            site_id: SITE_ID,
            discountCode: code,
            discount: discountAmount,
            taxAmount,
            shippingNew,
            currency: distributorDetail?.selected_currency
          })
        )
        setCheckoutUrl(data.checkoutUrl || null)
      } catch (err) {
        console.log(err)
        setError(t('something_went_wrong'))
      } finally {
        setLoading(false)
      }
    }

    createPayment()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grandTotal, orderId, itemsReady, lineItemsKey])

  const handlePay = () => {
    if (checkoutUrl) window.location.href = checkoutUrl
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>
  }

  return (
    <div className="mt-4">
      <Button
        onClick={handlePay}
        disabled={loading || !checkoutUrl}
        className="w-full cursor-pointer bg-brand text-white hover:bg-brand-dark"
      >
        {loading ? t('loading') || 'Loading...' : 'Pay with Mollie'}
      </Button>
    </div>
  )
}
