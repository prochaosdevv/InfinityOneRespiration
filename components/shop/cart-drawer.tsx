'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import * as Dialog from '@radix-ui/react-dialog'
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'
import { BRAND_THEME_CLASS } from '@/components/site-theme'
import { API_URL, IMAGE_URL, SITE_ID } from '@/config'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import { getCurrencySymbol } from '@/lib/shop/currency'
import './cart-drawer.css'

// System products bundle a curated set of modules by module_enum, independent of
// (and taking priority over) the product's own module_id column. Must match
// shopping-cart-new.tsx so the cart can't disagree with the shop about what's included.
const SYSTEM_MODULE_ENUMS: Record<string, string[]> = {
  '132': ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE'],
  '133': ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE', 'MANAGEMENT_MODULE', 'TRAINER_MODULE', 'HRV_MODULE'],
  '134': ['ADVANCED_FEATURES_MODULE', 'CLIENTS_MODULE', 'GROUP_MODULE', 'MANAGEMENT_MODULE'],
}

const splitIds = (ids: unknown) =>
  String(ids || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

const htmlToText = (html: string) =>
  html ? new DOMParser().parseFromString(html, 'text/html').body.textContent || '' : ''

function ModuleList({ title, names, price }: { title: string; names: string[]; price?: string }) {
  if (names.length === 0) return null
  return (
    <div className="cart-modules">
      <p>
        {title} {price && <strong>(+{price})</strong>}
      </p>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

export default function CartDrawer() {
  const { items, fetchCart, distributorDetail, cartOpen, setCartOpen } = useCart()
  const { t } = useLanguage()
  const router = useRouter()

  const [products, setProducts] = useState<Record<string, any>>({})
  const [allModules, setAllModules] = useState<any[]>([])
  const [stock, setStock] = useState<any>({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const distributorId = distributorDetail?.distributor_id
  const productIds = [...new Set(items.map((i: any) => String(i.product_id)))].sort().join(',')

  useEffect(() => {
    if (!cartOpen) return
    setError('')
    fetchCart()
    axios
      .get(`${API_URL}/get/all/modules`)
      .then(({ data }) => setAllModules(data?.modules || data?.data || data || []))
      .catch((err) => console.log('Modules Error', err))
  }, [cartOpen])

  // Stock is tracked per distributor account, not per site.
  useEffect(() => {
    if (!cartOpen || !distributorId) return
    axios
      .get(`${API_URL}/txn/${distributorId}`)
      .then(({ data }) => setStock(data))
      .catch((err) => console.log('Txn Error', err))
  }, [cartOpen, distributorId])

  useEffect(() => {
    if (!cartOpen) return
    splitIds(productIds).forEach((id) => {
      axios
        .get(`${API_URL}/get/product/by/${id}`)
        .then(({ data }) => setProducts((prev) => ({ ...prev, [id]: data.data?.[0] })))
        .catch((err) => console.log('Product Error', err))
    })
  }, [cartOpen, productIds])

  const nameOf = (item: any): string => products[item.product_id]?.name || item.product_name || ''
  const isWarranty = (item: any) => nameOf(item).toLowerCase().includes('warranty')
  const isDevice = (item: any) => !isWarranty(item) && !nameOf(item).toLowerCase().includes('capnosensor')

  const total = useMemo(
    () => items.reduce((sum: number, item: any) => sum + Number(item.total_price || 0), 0),
    [items]
  )
  const money = (amount: number) =>
    `${getCurrencySymbol(distributorDetail?.selected_currency)}${amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`

  const modulesOf = (item: any) => {
    const included: string[] = []
    const addons: string[] = []
    const bundledIds = splitIds(products[item.product_id]?.module_id)
    const systemEnums = SYSTEM_MODULE_ENUMS[String(item.product_id)]

    splitIds(item.moduleIds).forEach((id) => {
      const mod = allModules.find((m) => String(m._id || m.id) === id)
      if (!mod) return
      const name = String(mod.name || '')
      const key = name.toLowerCase().replace(/\s+/g, '')
      // Basic and Reports come with every system.
      const isIncluded =
        key.includes('basic') ||
        key.includes('report') ||
        (systemEnums ? systemEnums.includes(mod.module_enum || '') : bundledIds.includes(id))
      ;(isIncluded ? included : addons).push(name)
    })

    if (!item.moduleIds) return { included, addons, addonPrice: 0 }
    const addonPrice = Math.max(0, Number(item.total_price || 0) / Number(item.quantity || 1) - Number(item.unit_price || 0))
    return { included, addons, addonPrice }
  }

  const itemCount = items.reduce((sum: number, item: any) => sum + Number(item.quantity || 0), 0)
  const addonTotal = items.reduce(
    (sum: number, item: any) => sum + modulesOf(item).addonPrice * Number(item.quantity || 1),
    0
  )

  /** Returns why one more can't be added, or '' if it can. */
  const increaseBlockedReason = (item: any) => {
    const next = Number(item.quantity) + 1
    if (isWarranty(item)) {
      // One warranty per device.
      const devices = items.filter(isDevice).reduce((sum: number, i: any) => sum + Number(i.quantity || 0), 0)
      if (devices === 0) return t('warranty_requires_device')
      if (next > devices) return t('warranty_max_quantity')
    }
    if (next > stock?.device?.[0]?.available) return t('max_quantity_reached')
    if (next * splitIds(item.moduleIds).length > stock?.module?.[0]?.available) return t('max_module_quantity')
    return ''
  }

  const run = async (request: () => Promise<unknown>) => {
    setError('')
    setBusy(true)
    try {
      await request()
      await fetchCart()
    } catch (err: any) {
      setError(err?.response?.data?.message || t('something_went_wrong'))
    } finally {
      setBusy(false)
    }
  }

  const changeQuantity = (item: any, delta: 1 | -1) => {
    const blocked = delta === 1 ? increaseBlockedReason(item) : ''
    if (blocked) {
      setError(blocked)
      return
    }
    run(() =>
      axios.put(`${API_URL}/distributor/update/cart/by/${localStorage.getItem('user')}`, {
        cart_ids: [item.id],
        quantities: [delta],
        site_id: SITE_ID,
      })
    )
  }

  const removeItem = (item: any) => {
    // A warranty only makes sense alongside a device, so it goes when the device does.
    const removing = isDevice(item) ? [item, ...items.filter((i: any) => i.id !== item.id && isWarranty(i))] : [item]
    run(() => Promise.all(removing.map((i) => axios.delete(`${API_URL}/delete/cart/by/${i.id}`))))
  }

  const checkout = () => {
    setCartOpen(false)
    router.push('/place-order')
  }

  return (
    <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="cart-overlay" />
        <Dialog.Content className={`cart-drawer ${BRAND_THEME_CLASS}`} aria-describedby={undefined}>
          <div className="cart-head">
            <Dialog.Title className="cart-title">{t('my_cart')}</Dialog.Title>
            <Dialog.Close className="cart-close">{t('close')}</Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">
                <ShoppingCart size={36} />
              </span>
              <p>{t('cart_empty')}</p>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {items.map((item: any) => {
                  const { included, addons, addonPrice } = modulesOf(item)
                  const name = htmlToText(nameOf(item))
                  const image = products[item.product_id]?.product_images?.[0]
                  const last = Number(item.quantity) <= 1
                  return (
                    <li className="cart-item" key={item.id}>
                      <img className="cart-thumb" src={image ? `${IMAGE_URL}/${image}` : '/placeholder.svg'} alt="" />
                      <div className="cart-info">
                        <b>{name}</b>
                        <span>
                          {t('product_price')}: {money(Number(item.unit_price || 0))}
                        </span>
                        <ModuleList title={t('included_modules')} names={included} />
                        <ModuleList title={t('addon_modules')} names={addons} price={addonPrice > 0 ? money(addonPrice) : ''} />
                      </div>
                      <div className="cart-qty" role="group" aria-label={`${t('quantity')}: ${name}`}>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => (last ? removeItem(item) : changeQuantity(item, -1))}
                          aria-label={last ? `${t('remove')} ${name}` : `− ${name}`}
                        >
                          {last ? <Trash2 size={16} /> : <Minus size={16} />}
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button type="button" disabled={busy} onClick={() => changeQuantity(item, 1)} aria-label={`+ ${name}`}>
                          <Plus size={16} />
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
              {error && (
                <p className="cart-error" role="alert">
                  {error}
                </p>
              )}
              <section className="cart-summary" aria-labelledby="cart-summary-title">
                <h3 id="cart-summary-title">
                  {t('order_summary')} ({itemCount} {itemCount === 1 ? t('item') : t('items')})
                </h3>
                <dl>
                  <div>
                    <dt>{t('subtotal')}</dt>
                    <dd>{money(total - addonTotal)}</dd>
                  </div>
                  {addonTotal > 0 && (
                    <div>
                      <dt>{t('addon_modules')}</dt>
                      <dd>{money(addonTotal)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>{t('shipping')}</dt>
                    <dd>NA</dd>
                  </div>
                  <div className="cart-total">
                    <dt>{t('total_amount')}</dt>
                    <dd>{money(total)}</dd>
                  </div>
                </dl>
              </section>
              <button type="button" className="cart-checkout" disabled={busy} onClick={checkout}>
                {t('checkout')}
              </button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
