'use client'

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  useRouter,
} from 'next/navigation'
import { Button } from '@/components/ui/shop-button'
import Script from 'next/script'
import { useLanguage } from '@/context/language-context'
import { API_URL, SITE_ID } from '@/config'
import { useCart } from '@/context/cart-context'

// System products that bundle a curated set of modules for free (by
// module_enum, not product.module_id) — kept identical to
// shopping-cart-new.tsx's renderModuleRow so PayPal's line items can't
// disagree with what the shopping cart itself shows as included.
const ADVANCED_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE']
const PROFESSIONAL_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE', 'MANAGEMENT_MODULE', 'TRAINER_MODULE', 'HRV_MODULE']
const GROUP_SYSTEM_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CLIENTS_MODULE', 'GROUP_MODULE', 'MANAGEMENT_MODULE']

// Basic and Reports are bundled with every system, regardless of product.
const isAlwaysIncludedModule = (name: string) => {
  const n = name.toLowerCase().replace(/\s+/g, '')
  return n.includes('basic') || n.includes('report')
}

declare global {
  interface Window {
    paypal: any
  }
}

interface PaypalProps {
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

export default function Paypal({
  orderId,
  newAdd,
  totalAmount,
  itemTotalAmount,
  billing_address_info,
  shipping_address_info,
  shipping,
  orderItems,
  shippingNew,
  discountValue = 0,
  code = '',
  distributorDetail,
  taxAmount = 0,
}: PaypalProps) {
  const router = useRouter()
  const { t } = useLanguage()
   const { fetchCart } = useCart()

  const paypalRef =
    useRef<HTMLDivElement | null>(
      null
    )

  const [
    paypalLoaded,
    setPaypalLoaded,
  ] = useState(false)

  const [allModules, setAllModules] = useState<any[]>([])
  const [productDataById, setProductDataById] = useState<Record<string, any>>({})

  // Needed to segregate each item's modules into included-vs-addon, the same
  // way shopping-cart-new.tsx does, so only genuine add-ons become their own
  // PayPal line item.
  useEffect(() => {
    fetch(`${API_URL}/get/all/modules`)
      .then((res) => res.json())
      .then((data) => setAllModules(data?.modules || data?.data || data || []))
      .catch(() => setAllModules([]))
  }, [])

  useEffect(() => {
    const productIds = Array.from(
      new Set(orderItems.filter((e) => e?.moduleIds).map((e) => String(e.product_id)))
    ).filter((pid) => !(pid in productDataById))

    if (productIds.length === 0) return

    Promise.all(
      productIds.map((pid) =>
        fetch(`${API_URL}/get/product/by/${pid}`)
          .then((res) => res.json())
          .then((data) => [pid, data?.data?.[0]] as const)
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
  }, [orderItems])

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
      // line at the blended total — same as this component did before —
      // rather than risk double-counting modules as both base and add-on.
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

  const shippingFee = Number(shipping || 0)

  const discountAmount = Number(discountValue || 0)

  // totalAmount from server already includes product price + shipping
  const grandTotal = Number(
    (
      Number(totalAmount || 0) +
      Number(taxAmount || 0) -
      discountAmount
    ).toFixed(2)
  )

  const purchase_units = [
    {
      amount: {
        currency_code: distributorDetail?.selected_currency || 'USD',

        value: grandTotal.toFixed(2),

        breakdown: {
          item_total: {
            currency_code: distributorDetail?.selected_currency || 'USD',
            // itemTotalAmount is the server's product-only total (no shipping)
            value: Number(itemTotalAmount || 0).toFixed(2),
          },

          shipping: {
            currency_code: distributorDetail?.selected_currency || 'USD',
            value: shippingFee.toFixed(2),
          },

          tax_total: {
            currency_code: distributorDetail?.selected_currency || 'USD',
            value: taxAmount.toFixed(2),
          },

          discount: {
            currency_code: distributorDetail?.selected_currency || 'USD',
            value: discountAmount.toFixed(2),
          },
        },
      },

      items: lineItems.map((line) => ({
        name: line.name,
        description: line.name,
        unit_amount: {
          currency_code: distributorDetail?.selected_currency || 'USD',
          value: line.unitPrice.toFixed(2),
        },
        quantity: String(line.quantity),
      })),

      shipping: {
        name: {
          full_name:
            !newAdd
              ? billing_address_info?.fname
              : shipping_address_info?.fname,
        },

        address: {
          address_line_1:
            !newAdd
              ? billing_address_info?.address_1
              : shipping_address_info?.address_1,

          address_line_2:
            !newAdd
              ? billing_address_info?.address_2
              : shipping_address_info?.address_2,

          admin_area_2:
            !newAdd
              ? billing_address_info?.city
              : shipping_address_info?.city,

          admin_area_1:
            !newAdd
              ? billing_address_info?.state
              : shipping_address_info?.state,

          postal_code:
            !newAdd
              ? billing_address_info?.postal
              : shipping_address_info?.postal,

          country_code:
            !newAdd
              ? billing_address_info?.country
              : shipping_address_info?.country,
        },
      },
    },
  ]

  useEffect(() => {
    if (
      !paypalLoaded ||
      !window.paypal ||
      !paypalRef.current
    ) {
      return
    }

    paypalRef.current.innerHTML =
      ''

    window.paypal
      .Buttons({
        style: {
          layout: 'vertical',
          shape: 'rect',
          label: 'paypal',
        },

        createOrder: (
          _data: any,
          actions: any
        ) => {
          return actions.order.create(
            {
              purchase_units,
            }
          )
        },

        onApprove: async (
          _data: any,
          actions: any
        ) => {
          return actions.order
            .capture()
            .then(
              async (
                details: any
              ) => {
                await confirmOrder(
                  orderId,
                  details
                )
              }
            )
        },

        onError: (err: any) => {
          console.error(
            'PayPal Error:',
            err
          )

          alert(
            t('something_went_wrong')
          )
        },
      })
      .render(paypalRef.current)
    // lineItems is included so the button rebinds once the async module/product
    // fetches resolve — without it, createOrder would keep closing over the
    // very first (pre-fetch, single-line-per-product) purchase_units.
  }, [paypalLoaded, grandTotal, lineItems])

  const confirmOrder =
    async (
      id: string | null,
      details: any
    ) => {
      try {
        const response =
          await fetch(
            `${API_URL}/distributor/shopping-cart/confirm-order`,
            {
              method: 'PUT',

              headers: {
                'Content-Type':
                  'application/json',
              },

              body: JSON.stringify(
                {
                  order_id: id,

                  transaction_body:
                    JSON.stringify(
                      details
                    ),

                  transaction_id:
                    details.id,

                  shipping_method:
                    shippingNew,

                  discountCode:
                    code,

                  discount:
                    discountAmount,

                  taxAmount:
                    taxAmount,

                  site_id:
                    SITE_ID,
                }
              ),
            }
          )

        const data =
          await response.json()

        if (data.status) {
            localStorage.removeItem('user')
            await fetchCart()
            router.push(`/view-order/${data?.order_id}`);
        } else {
          alert(
            t('something_went_wrong')
          )
        }
      } catch (error) {
        console.error(
          'Order confirmation error:',
          error
        )

        alert(
          t('something_went_wrong')
        )
      }
    }

  return (
    <div className="shop-light mt-4 rounded-md p-3">
      {!!distributorDetail?.paypal_client_id && (
        <Script
          src={`https://www.paypal.com/sdk/js?client-id=${distributorDetail?.paypal_client_id}&currency=${distributorDetail?.selected_currency || 'USD'}&intent=capture`}
          strategy="afterInteractive"
          onLoad={() => {
            setPaypalLoaded(true)
          }}
        />
      )}

      <div
        data-pp-message
        data-pp-style-layout="text"
        data-pp-style-logo-type="inline"
        data-pp-style-text-color="black"
        data-pp-style-text-size="16"
        data-pp-amount={grandTotal}
        data-pp-placement="payment"
      />

      <div
        ref={paypalRef}
        className="mt-4"
      />

      {!paypalLoaded && (
        <Button
          disabled
          className="w-full"
        >
          {t('loading_paypal')}
        </Button>
      )}
    </div>
  )
}
