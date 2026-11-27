'use client'

import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import {
  Trash2,
  Plus,
  Minus,
  Loader2,
  ArrowLeft,
  X,
} from 'lucide-react'

import { toast } from '@/hooks/use-toast'

import { Button } from '@/components/ui/shop-button'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import {
  API_URL,
  IMAGE_URL,
  SITE_ID,
} from '@/config'
import { useRouter } from 'next/navigation'
import { getCurrencySymbol } from '@/lib/shop/currency'

interface CartViewProps {
  onCheckout: () => void
  onContinueShopping: () => void
}

export default function CartView({
  onCheckout,
  onContinueShopping,
}: CartViewProps) {
  const { items, fetchCart, distributorDetail } = useCart()

  const { t } = useLanguage()

  const [loadingId, setLoadingId] =
    useState<string>('')
  const [errorModal, setErrorModal] =
    useState<{ title: string; message: string } | null>(null)

  const [productData, setProductData] =
    useState<any>({})

    const [txnStats, setTxnStats] =
    useState<any>({})

  const [allModules, setAllModules] =
    useState<any[]>([])

  const calculateItemTotal = (
    item: any
  ) => {
    return Number(
      item?.total_price || 0
    )
  }

  const cartTotal = useMemo(() => {
    return items.reduce(
      (sum: number, item: any) =>
        sum +
        calculateItemTotal(item),
      0
    )
  }, [items])

  // Extended Warranty is capped to the quantity of CapnoGO device(s) in the
  // cart — one warranty per device — so sum every non-accessory cart item.
  const mainDeviceQty = useMemo(() => {
    return items.reduce((sum: number, item: any) => {
      const product = productData[item?.product_id]
      const name = (product?.name || item?.product_name || '').toLowerCase()
      if (name.includes('warranty') || name.includes('capnosensor')) return sum
      return sum + Number(item?.quantity || 0)
    }, 0)
  }, [items, productData])

  const getproductData = async (
    productId: string
  ) => {
    try {
      const res = await axios.get(
        `${API_URL}/get/product/by/${productId}`
      )

      if (res.status === 200) {
        setProductData(
          (prev: any) => ({
            ...prev,
            [productId]:
              res.data.data?.[0],
          })
        )
      }
    } catch (err) {
      console.log(
        'Product Error',
        err
      )
    }
  }

  const getTxnData = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/txn/${distributorDetail?.distributor_id}`
      )

      if (res.status === 200) {
        setTxnStats(res.data)
      }
    } catch (err) {
      console.log(
        'Txn Error',
        err
      )
    }
  }

  const fetchAllModules = async () => {
    try {
      const res = await fetch(
        `${API_URL}/get/all/modules`
      )
      const data = await res.json()
      setAllModules(
        data?.modules || data?.data || data || []
      )
    } catch (err) {
      console.log('Modules Error', err)
    }
  }

  // System products that bundle a curated set of modules by module_enum,
  // independent of (and taking priority over) the product's own module_id
  // column — ported from shopping-cart-new.tsx's renderModuleRow so this
  // page can't disagree with the shopping cart about what's included.
  const ADVANCED_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE']
  const PROFESSIONAL_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE', 'MANAGEMENT_MODULE', 'TRAINER_MODULE', 'HRV_MODULE']
  const GROUP_SYSTEM_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CLIENTS_MODULE', 'GROUP_MODULE', 'MANAGEMENT_MODULE']

  const getModuleSegregation = (item: any) => {
    if (!item?.moduleIds) {
      return { includedNames: [], addonNames: [], addonPricePerUnit: 0, isSegregated: false }
    }

    const productId = String(item.product_id)
    const moduleIds = item.moduleIds.split(',').filter(Boolean).map((s: string) => s.trim())
    const qty = Number(item.quantity || 1)
    const addonPricePerUnit = Math.max(
      0,
      Number(item.total_price || 0) / qty - Number(item.unit_price || 0)
    )

    const resolveModule = (id: string) =>
      allModules.find((m: any) => String(m._id || m.id) === String(id))

    // Basic and Reports are bundled with every system, regardless of product.
    const isAlwaysIncluded = (name: string) => {
      const n = name.toLowerCase().replace(/\s+/g, '')
      return n.includes('basic') || n.includes('report')
    }

    // A module is "included" when Basic/Reports, when it's part of the curated
    // enum set for this System product, or — for other products — when it's
    // listed in the product's own module_id. Everything else is an add-on.
    const bundledModuleId = productData[productId]?.module_id
    const bundledIds = bundledModuleId
      ? String(bundledModuleId).split(',').map((s: string) => s.trim())
      : []

    const isIncluded = (mod: any) => {
      if (isAlwaysIncluded(mod?.name || '')) return true
      if (productId === '133') return PROFESSIONAL_MODULE_ENUMS.includes(mod?.module_enum || '')
      if (productId === '134') return GROUP_SYSTEM_MODULE_ENUMS.includes(mod?.module_enum || '')
      if (productId === '132') return ADVANCED_MODULE_ENUMS.includes(mod?.module_enum || '')
      return bundledIds.includes(String(mod?._id || mod?.id))
    }

    const includedNames: string[] = []
    const addonNames: string[] = []
    moduleIds.forEach((id: string) => {
      const mod = resolveModule(id)
      const name = mod?.name || id
      if (isIncluded(mod)) {
        includedNames.push(name)
      } else {
        addonNames.push(name)
      }
    })

    return { includedNames, addonNames, addonPricePerUnit, isSegregated: true }
  }

  useEffect(() => {
    fetchAllModules()
  }, [])

  // Device/module stock (txn) is tracked per distributor account, not per
  // site, so this needs the real distributor id resolved from the site
  // (distributorDetail.distributor_id) — not the site_id itself.
  useEffect(() => {
    if (distributorDetail?.distributor_id) getTxnData()
  }, [distributorDetail?.distributor_id])

  useEffect(() => {
    if (items?.length > 0) {
      items.forEach((item: any) => {
        if (item?.product_id) {
          getproductData(
            item.product_id
          )
        }
      })
    }
  }, [items])

  const updateQuantity = async (
    item: any,
    type: 'inc' | 'dec'
  ) => {
    let newQuantity =
      type === 'inc'
        ? item.quantity + 1
        : item.quantity - 1

    if (newQuantity < 1) return

    if (type === 'inc') {
      const product = productData[item?.product_id]
      const name = (product?.name || item?.product_name || '').toLowerCase()
      if (name.includes('warranty')) {
        if (mainDeviceQty === 0) {
          setErrorModal({ title: t('error'), message: t('warranty_requires_device') })
          return
        }
        if (newQuantity > mainDeviceQty) {
          setErrorModal({ title: t('error'), message: t('warranty_max_quantity') })
          return
        }
      }
    }

    if (
      type === 'inc' &&
      newQuantity >
        txnStats?.device?.[0]
          ?.available
    ) {
      setErrorModal({ title: t('error'), message: t('max_quantity_reached') })
      return
    }

    if (
      type === 'inc' &&
      item.moduleIds &&
      txnStats?.module?.[0]?.available !== undefined
    ) {
      const moduleCount = item.moduleIds
        .split(',')
        .filter(Boolean).length
      if (newQuantity * moduleCount > txnStats.module[0].available) {
        setErrorModal({ title: t('error'), message: t('max_module_quantity') })
        return
      }
    }

    try {
      setLoadingId(item?.id)

      const quantities =
        newQuantity > item.quantity
          ? newQuantity -
            item.quantity
          : -item.quantity +
            newQuantity

      const res = await axios.put(
        `${API_URL}/distributor/update/cart/by/${localStorage.getItem(
          'user'
        )}`,
        {
          cart_ids: [item?.id],
          quantities: [quantities],
          site_id:
            SITE_ID,
        }
      )

      if (res.status === 200) {
   toast({
  title: t('success'),
  description:
    res.data.message || t('modules_added'),
})
      }

      await fetchCart()
    } catch (err: any) {
      console.log(err)

      const message =
        err?.response?.data
          ?.message ||
        t('something_went_wrong')

      setErrorModal({ title: t('error'), message })
    } finally {
      setLoadingId('')
    }
  }

  const removeCart = async (
    cartId: string
  ) => {
    try {
      setLoadingId(cartId)

      // Warranty only makes sense alongside a device — removing the device
      // (any non-accessory cart item) takes any Extended Warranty items with it.
      const removedItem = (items || []).find((ci: any) => String(ci?.id) === String(cartId))
      const removedProduct = removedItem ? productData[removedItem.product_id] : undefined
      const removedName = (removedProduct?.name || removedItem?.product_name || '').toLowerCase()
      const isRemovingDevice = !!removedItem && !removedName.includes('warranty') && !removedName.includes('capnosensor')

      const idsToDelete = [cartId]
      if (isRemovingDevice) {
        const warrantyItems = (items || []).filter((ci: any) => {
          if (String(ci?.id) === String(cartId)) return false
          const p = productData[ci?.product_id]
          const name = (p?.name || ci?.product_name || '').toLowerCase()
          return name.includes('warranty')
        })
        idsToDelete.push(...warrantyItems.map((ci: any) => String(ci.id)))
      }

      const res = await Promise.all(
        idsToDelete.map((id) => axios.delete(`${API_URL}/delete/cart/by/${id}`))
      )

      if (res[0]?.status === 200) {
        toast({
          title: t('success'),
          description: res[0].data?.message || t('item_removed'),
        })
      }

      await fetchCart()
    } catch (err: any) {
      console.log(err)

      const message =
        err?.response?.data
          ?.message ||
        t('something_went_wrong')

      setErrorModal({ title: t('error'), message })
    } finally {
      setLoadingId('')
    }
  }

  const htmlToText = (
    html: string
  ) => {
    if (!html) return ''

    const doc =
      new DOMParser().parseFromString(
        html,
        'text/html'
      )

    return (
      doc.body.textContent || ''
    )
  }
  const router = useRouter();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
         <button
          onClick={onContinueShopping}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-black hover:border-purple-200 transition mb-4"
        >
          <ArrowLeft className="size-4" />
          {t('back')}
        </button>
      <h2 className="text-4xl font-bold text-brand mb-8">
        {t('shopping_cart')}
      </h2>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg mb-6">
            {t('cart_empty')}
          </p>

          <Button
            onClick={
              onContinueShopping
            }
            className="cursor-pointer bg-brand hover:bg-brand-dark"
          >
            {t('continue_shopping')}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="border border-gray-200 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {t('my_cart')} (
                  {items.length}{' '}
                  {items.length === 1
                    ? t('item')
                    : t('items')}
                  )
                </h3>

                <div className="text-lg font-bold text-brand">
                  {t('total')}: {getCurrencySymbol(distributorDetail?.selected_currency)}
                  {cartTotal.toFixed(
                    2
                  )}
                </div>
              </div>

              <hr className="mb-6" />

              <div className="space-y-6">
                {items.map(
                  (item: any) => {
                    const itemTotal =
                      calculateItemTotal(
                        item
                      )

                    const product =
                      productData[
                        item?.product_id
                      ]

                    const {
                      includedNames,
                      addonNames,
                      addonPricePerUnit,
                      isSegregated,
                    } = getModuleSegregation(item)

                    return (
                      <div
                        key={item?.id}
                        className="flex flex-col md:flex-row gap-5 border-b border-gray-200 pb-6"
                      >
                        {/* Image */}
                        <div className="w-full md:w-40 h-40 rounded-xl overflow-hidden border border-gray-200 bg-white flex items-center justify-center">
                          <img
                            src={
                              product
                                ?.product_images?.[0]
                                ? `${IMAGE_URL}/${product?.product_images?.[0]}`
                                : '/placeholder.png'
                            }
                            alt={
                              product?.name
                            }
                            className="w-full h-full object-contain"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-900 mb-2">
                            {htmlToText(
                              product?.name ||
                                item?.product_name ||
                                ''
                            )}
                          </h4>

                          <p className="text-sm text-gray-600 mb-3">
                            {htmlToText(
                              product?.subtitle ||
                                ''
                            )}
                          </p>

                          {item?.moduleNames && (
                            isSegregated ? (
                              <div className="mb-4 space-y-3">
                                {includedNames.length > 0 && (
                                  <div>
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                                      {t('included_modules')}
                                    </p>
                                    <ul className="ml-5 list-disc text-sm text-gray-600 space-y-1">
                                      {includedNames.map((name: string, idx: number) => (
                                        <li key={idx}>
                                          {name}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                                {addonNames.length > 0 && (
                                  <div>
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                                      {t('addon_modules')}
                                    </p>
                                    <ul className="ml-5 list-disc text-sm text-gray-600 space-y-1">
                                      {addonNames.map((name: string, idx: number) => (
                                        <li key={idx}>{name}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <ul className="mb-4 ml-5 list-disc text-sm text-gray-600 space-y-1">
                                {(item.moduleNames as string)
                                  .split(',')
                                  .map(
                                    (
                                      module: string,
                                      idx: number
                                    ) => (
                                      <li key={idx}>
                                        {module.trim()}
                                      </li>
                                    )
                                  )}
                              </ul>
                            )
                          )}

                          <div className="space-y-3">
                            {/* Base Plan / Product Price */}
                            <div className="flex justify-between items-center">
                              <span className="text-gray-600">
                                {isSegregated
                                  ? t('base_plan_price')
                                  : t('product_price')}
                              </span>

                              <span className="font-semibold text-gray-900">
                                {getCurrencySymbol(distributorDetail?.selected_currency)}
                                {Number(
                                  item?.unit_price ||
                                    0
                                ).toFixed(
                                  2
                                )}
                              </span>
                            </div>

                            {/* Add-on Modules Price */}
                            {isSegregated &&
                              addonNames.length > 0 &&
                              addonPricePerUnit > 0 && (
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-600">
                                    {t('addon_modules')} ({addonNames.length})
                                  </span>
                                  <span className="font-semibold text-gray-900">
                                    +{getCurrencySymbol(distributorDetail?.selected_currency)}{addonPricePerUnit.toFixed(2)}
                                  </span>
                                </div>
                              )}

                            {/* Quantity */}
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">
                                {t('quantity')}
                              </span>

                              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item,
                                      'dec'
                                    )
                                  }
                                  disabled={
                                    item?.quantity <=
                                      1 ||
                                    loadingId ===
                                      item?.id
                                  }
                                  className="cursor-pointer px-3 py-2 hover:bg-gray-100 disabled:opacity-50"
                                >
                                  <Minus className="w-4 h-4 text-brand" />
                                </button>

                                <div className="w-14 text-center border-x border-gray-300 py-2 font-semibold">
                                  {
                                    item?.quantity
                                  }
                                </div>

                                <button
                                  onClick={() =>
                                    updateQuantity(
                                      item,
                                      'inc'
                                    )
                                  }
                                  disabled={
                                    loadingId ===
                                    item?.id
                                  }
                                  className="cursor-pointer px-3 py-2 hover:bg-gray-100 disabled:opacity-50"
                                >
                                  <Plus className="w-4 h-4 text-brand" />
                                </button>
                              </div>
                            </div>

                            {/* Total */}
                            <div className="flex justify-between items-center pt-2 border-t">
                              <span className="font-bold text-gray-900">
                                {t('total')}
                              </span>

                              <span className="text-lg font-bold text-brand">
                                {getCurrencySymbol(distributorDetail?.selected_currency)}
                                {itemTotal.toFixed(
                                  2
                                )}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Remove */}
                        <div className="flex md:block">
                          <Button
                            onClick={() =>
                              removeCart(
                                item?.id
                              )
                            }
                            disabled={
                              loadingId ===
                              item?.id
                            }
                            className="cursor-pointer bg-brand hover:bg-brand-dark text-white"
                          >
                            {loadingId ===
                            item?.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <>
                                <Trash2 className="w-4 h-4 mr-2" />
                                {t('remove')}
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    )
                  }
                )}
              </div>
            </div>
          </div>

          {/* Price Details */}
          <div className="border border-gray-200 rounded-2xl p-6 h-fit sticky top-5">
            <h3 className="text-xl font-bold text-brand mb-4">
              {t('order_summary')} (
              {items.length}{' '}
              {items.length === 1
                ? t('item')
                : t('items')}
              )
            </h3>

            <hr className="mb-5" />

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-700">
                  {t('total')}
                </span>

                <span className="font-semibold">
                  {getCurrencySymbol(distributorDetail?.selected_currency)}
                  {cartTotal.toFixed(
                    2
                  )}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-700">
                  {t('shipping')}
                </span>

                <span className="font-semibold">
                  NA
                </span>
              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>
                  {t('total_amount')}
                </span>

                <span>
                  {getCurrencySymbol(distributorDetail?.selected_currency)}
                  {cartTotal.toFixed(
                    2
                  )}
                </span>
              </div>
            </div>

            <div className="space-y-3 mt-8">
              <Button
                onClick={onCheckout}
                className="cursor-pointer w-full bg-brand hover:bg-brand-dark text-white h-12"
              >
                {t('place_order')}
              </Button>

              <Button
                onClick={
                  onContinueShopping
                }
                variant="outline"
                className="cursor-pointer w-full h-12"
              >
                {t('continue_shopping')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Error modal */}
      {errorModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={() => setErrorModal(null)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-red-600 px-6 py-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                  <X className="w-4 h-4 text-white" />
                </div>
                <p className="text-sm font-bold text-white">{errorModal.title}</p>
              </div>
              <button
                onClick={() => setErrorModal(null)}
                className="cursor-pointer p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-6 py-5">
              <p className="text-sm text-red-600 leading-relaxed">{errorModal.message}</p>
            </div>
            <div className="px-6 pb-5 flex justify-end">
              <button
                onClick={() => setErrorModal(null)}
                className="cursor-pointer px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors"
              >
                {t('ok')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
