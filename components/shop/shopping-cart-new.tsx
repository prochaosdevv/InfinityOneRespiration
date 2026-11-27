'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import { X, ChevronLeft, ChevronRight, ShoppingCart as CartIcon, Trash2, Loader2Icon, ArrowLeft } from 'lucide-react'
import ModuleSelector from './module-selector'
import UpgradeLoginFlow from './upgrade-login-flow'
import WarningPopup from './warning-popup'
import ManagementWarningModal from './management-warning-modal'
import { API_URL, SITE_ID } from '@/config'
import { useRouter } from 'next/navigation'
import { toast } from '@/hooks/use-toast'
import { getSlides } from '@/data/slides'
import { getCurrencySymbol } from '@/lib/shop/currency'
import { getStoredCustomerLogin } from '@/lib/shop/customer-login'
import ProductGallery from '../product-gallery'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Product {
  id: string
  _id?: string
  name: string
  price: number
  sale_price?: number
  module_id?: string   // comma-separated module ids bundled with this product
  description?: string   // HTML product description from the API
  description_translations?: string   // JSON string: { [languageCode]: HTML } — per-language descriptions
  _sourceCategory?: '22' | '24'   // which endpoint this came from — 24 renders as an accessory
}

interface Module {
  id: string
  _id?: string
  name: string
  description?: string
  module_enum?: string
  price?: number
}


// ─── Slide Modal ──────────────────────────────────────────────────────────────

function SlideModal({
  slideNums,
  onClose,
}: {
  slideNums: number[]
  onClose: () => void
}) {
  const { t, language } = useLanguage()
  const [index, setIndex] = useState(0)

  const current = getSlides(language)[slideNums[index]]
  const total = slideNums.length
  const hasPrev = index > 0
  const hasNext = index < total - 1

  if (!current) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="flex items-center justify-between px-6 py-4 border-b rounded-t-2xl bg-brand text-white">
          <h2 className="text-lg font-bold leading-tight">{current.title}</h2>
          <button
            onClick={onClose}
            className="cursor-pointer text-white/80 hover:text-white transition-colors ml-4 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {current.body} 
        </div>

        {/* Navigation footer — only shown when multiple slides */}
        {total > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t bg-gray-50 rounded-b-2xl">
            <button
              onClick={() => setIndex(index - 1)}
              disabled={!hasPrev}
              className="cursor-pointer flex items-center gap-1 text-sm font-medium text-brand disabled:text-gray-300 disabled:cursor-not-allowed hover:text-brand-dark transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('previous')}
            </button>

            <span className="text-xs text-gray-400 font-medium">
              {index + 1} / {total}
            </span>

            <button
              onClick={() => setIndex(index + 1)}
              disabled={!hasNext}
              className="cursor-pointer flex items-center gap-1 text-sm font-medium text-brand disabled:text-gray-300 disabled:cursor-not-allowed hover:text-brand-dark transition-colors"
            >
              {t('next')}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Product Description Modal ─────────────────────────────────────────────────

function ProductDescriptionModal({
  product,
  onClose,
}: {
  product: Product
  onClose: () => void
}) {
  const { language } = useLanguage()

  const description = (() => {
    if (!product.description_translations) return product.description || ''
    try {
      const byLanguage = JSON.parse(product.description_translations)
      return byLanguage?.[language] || byLanguage?.en || product.description || ''
    } catch {
      return product.description || ''
    }
  })()

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b rounded-t-2xl bg-brand text-white">
          <h2 className="text-lg font-bold leading-tight">{product.name}</h2>
          <button
            onClick={onClose}
            className="cursor-pointer text-white/80 hover:text-white transition-colors ml-4 flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto px-6 py-5 text-sm text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </div>
  )
}

// ─── Cart item list definitions ───────────────────────────────────────────────

interface CartProduct {
  label: string
  price?: string
  note?: string
  slideNums: number[]
  productId?: string     // canonical product id — matched exactly, takes priority over nameKeyword
  nameKeyword?: string   // partial match against API product name — used only when productId is absent
  underline?: boolean
  underlineLast?: boolean
  product?: Product      // pre-resolved API product, bypasses productId/nameKeyword matching
}

// Canonical system product ids (same ids the backend keys is_basic/is_esports/etc. off of).
// Matching by id — not by name — because distributors can add their own products whose
// names also contain "basic", "advanced", etc., which broke the old substring match.
const CAPNOGO_PRODUCTS: CartProduct[] = [
  { label: 'CapnoGO™ Basic', price: '$995.00', slideNums: [8, 9, 10, 25], productId: '130', nameKeyword: 'basic', underlineLast: true },
  { label: 'CapnoGO™ E-sports', price: '$995.00', note: 'note_available_oct_2026', slideNums: [16, 26], productId: '131', nameKeyword: 'e-sport', underlineLast: true },
]

const SYSTEM_PRODUCTS: CartProduct[] = [
  { label: 'Advanced System', price: '$1,745.00', slideNums: [27], productId: '132', nameKeyword: 'advanced' },
  { label: 'Professional System', price: '$2,495.00', slideNums: [28, 29], productId: '133', nameKeyword: 'professional' },
  { label: 'Group System', price: '$1,745.00 (each CapnoGO, 2–6)', slideNums: [30], productId: '134', nameKeyword: 'group' },
]

const MODULE_LINKS: { label: string; note?: string; slideNums: number[]; moduleKeyword?: string }[] = [
  { label: 'Advanced Features', slideNums: [13], moduleKeyword: 'advanced' },
  { label: 'Computer', note: 'note_included_in_all_systems', slideNums: [12], moduleKeyword: 'basic' },
  { label: 'Cellphone', slideNums: [14], moduleKeyword: 'cellphone' },
  { label: 'Clients', slideNums: [15], moduleKeyword: 'client' },
  { label: 'E-sports', note: 'note_available_oct_2026', slideNums: [16], moduleKeyword: 'e-sport' },
  { label: 'Groupwork', slideNums: [17], moduleKeyword: 'group' },
  { label: 'HRV (Heart Rate Variability)', slideNums: [18], moduleKeyword: 'hrv' },
  { label: 'Management', slideNums: [19], moduleKeyword: 'management' },
  { label: 'Muscles (EMG)', slideNums: [20], moduleKeyword: 'muscle' },
  { label: 'Practicums', slideNums: [21], moduleKeyword: 'practicum' },
  { label: 'Reports', note: 'note_included_in_all_systems', slideNums: [22], moduleKeyword: 'report' },
  { label: 'Trainers', slideNums: [23], moduleKeyword: 'trainer' },
]

const INFO_LINKS: { label: string; slideNums: number[] }[] = [
  { label: 'Multiple instruments', slideNums: [32] },
  { label: 'Annual subscriptions', slideNums: [33] },
]

// ─── Main component ───────────────────────────────────────────────────────────

export default function ShoppingCartNew() {
  const { items, fetchCart, distributorDetail } = useCart()
  const { t } = useLanguage()
  const router = useRouter()

  const [products, setProducts] = useState<Product[]>([])
  const [upgradeProducts, setUpgradeProducts] = useState<Product[]>([])

  const [productsLoading, setProductsLoading] = useState(true)
  const [modules, setModules] = useState<Module[]>([])
  const [loadingModules, setLoadingModules] = useState(false)
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showModuleSelector, setShowModuleSelector] = useState(false)
  const [warningOpen, setWarningOpen] = useState(false)
  const [activeSlides, setActiveSlides] = useState<number[] | null>(null)
  const [descProduct, setDescProduct] = useState<Product | null>(null)
  const [moduleSelections, setModuleSelections] = useState<Record<string, string[]>>({})
  const [updatingModules, setUpdatingModules] = useState<Record<string, boolean>>({})
  const [txnStats, setTxnStats] = useState<any>({})
  const [modulePrices, setModulePrices] = useState<any>(0)
  const [errorModal, setErrorModal] = useState<{ title: string; message: string } | null>(null)
  const [managementWarning, setManagementWarning] = useState(false)

  useEffect(() => {
    fetchProducts()
    fetchModules()
    fetchModulePrices()
  }, [])

  // Device/module stock (txn) is tracked per distributor account, not per
  // site, so this needs the real distributor id resolved from the site
  // (distributorDetail.distributor_id) — not the site_id itself.
  useEffect(() => {
    if (distributorDetail?.distributor_id) fetchTxnStats()
  }, [distributorDetail?.distributor_id])

  const fetchTxnStats = async () => {
    try {
      const res = await fetch(`${API_URL}/txn/${distributorDetail?.distributor_id}`)
      const data = await res.json()
      setTxnStats(data)
    } catch {
      // non-critical — availability checks will simply pass if unavailable
    }
  }
  const fetchModulePrices = async () => {
    try {
      const res = await fetch(`${API_URL}/distributor/module/price/${SITE_ID}`)
      const data = await res.json()
      setModulePrices(data?.module_price)
    } catch {
      // non-critical — availability checks will simply pass if unavailable
    }
  }



  const fetchProducts = async () => {
    try {
      const [res22, res24, res25] = await Promise.all([
        fetch(`${API_URL}/get/system/product/22/${SITE_ID}`),
        fetch(`${API_URL}/get/system/product/24/${SITE_ID}`),
        fetch(`${API_URL}/get/system/product/25/${SITE_ID}`),
      ])
      const [data22, data24, data25] = await Promise.all([res22.json(), res24.json(), res25.json()])
      const list22 = (data22?.products || data22?.data || data22 || []).map((p: any) => ({ ...p, _sourceCategory: '22' }))
      const list24 = (data24?.products || data24?.data || data24 || []).map((p: any) => ({ ...p, _sourceCategory: '24' }))
      const list25 = data25?.products || data25?.data || data25 || []
      const merged = [...list22, ...list24]
      setProducts(merged.filter((p: any) => Number(p.price) > 0))
      setUpgradeProducts(list25.filter((p: any) => Number(p.price) > 0))
    } catch (err) {
      console.error('Error fetching products:', err)
    } finally {
      setProductsLoading(false)
    }
  }

  const fetchModules = async () => {
    setLoadingModules(true)
    try {
      const res = await fetch(`${API_URL}/get/all/modules`)
      const data = await res.json()
      if (res.ok) setModules(data?.modules || data?.data || data || [])
    } catch (err) {
      console.log(err)
    } finally {
      setLoadingModules(false)
    }
  }

  const [showUpgradeLogin, setShowUpgradeLogin] = useState(false)
  const [customerLogin, setCustomerLogin] = useState<any>(null)

  useEffect(() => {
    setCustomerLogin(getStoredCustomerLogin())
  }, [])

  const getProductId = (p: Product) => p._id || p.id

  const matchProduct = (keyword: string) =>
    products.find((p) => p.name.toLowerCase().includes(keyword.toLowerCase()))

  // Curated rows (CAPNOGO_PRODUCTS/SYSTEM_PRODUCTS) resolve by exact canonical
  // productId when one is set; nameKeyword is only a fallback for rows that
  // don't have a fixed id (e.g. accessories).
  const matchCuratedProduct = (item: CartProduct): Product | undefined => {
    if (item.productId) {
      return products.find((p) => String(getProductId(p)) === item.productId)
    }
    return item.nameKeyword ? matchProduct(item.nameKeyword) : undefined
  }

  const getQty = (pid: string) => quantities[pid] || 0

  const updateQty = (pid: string, delta: number) =>
    setQuantities((q) => ({ ...q, [pid]: Math.max(0, (q[pid] || 0) + delta) }))

  const ACCESSORY_PRODUCT_IDS = ['136', '137']

  const handleAddToCart = (product: Product) => {
    const pid = getProductId(product)
    const cartItems = items || []

    const existing = cartItems.find(
      (item: any) => String(item.product_id) === String(pid)
    )

    if (existing) {
      // Already in cart — re-add with existing modules (no-op effectively triggers qty update)
      const ids = existing.moduleIds
        ? existing.moduleIds.split(',').map((id: string) => id.trim())
        : []
      const mods = modules.filter((m) => ids.includes(String(m._id || m.id)))
      handleModulesSelected(mods, product)
      return
    }

    const hasNonAccessory = cartItems.some(
      (item: any) => !ACCESSORY_PRODUCT_IDS.includes(String(item.product_id))
    )

    if (hasNonAccessory) {
      setWarningOpen(true)
    } else {
      // Add with included modules pre-selected (same logic as ModuleSelector)
      const productId = String(getProductId(product))
      let defaultModules: Module[] = []
      if (productId === '133') {
        defaultModules = modules.filter((m) => PROFESSIONAL_MODULE_ENUMS.includes(m.module_enum || ''))
      } else if (productId === '134') {
        defaultModules = modules.filter((m) => GROUP_SYSTEM_MODULE_ENUMS.includes(m.module_enum || ''))
      } else if (productId === '132') {
        defaultModules = modules.filter((m) => ADVANCED_MODULE_ENUMS.includes(m.module_enum || ''))
      } else if (product.module_id) {
        const bundledIds = product.module_id.split(',').map((id) => id.trim()).filter(Boolean)
        defaultModules = modules.filter((m) => bundledIds.includes(String(m._id || m.id)))
      }
      handleModulesSelected(defaultModules, product)
    }
  }

  const handleClearCart = async () => {
    const cartItems = items || []
    try {
      await Promise.all(
        cartItems.map((item: any) =>
          fetch(`${API_URL}/delete/cart/by/${item.id}`, { method: 'DELETE' })
        )
      )
      setWarningOpen(false)
      fetchCart()
      toast({ title: t('success'), description: t('cart_cleared') })
    } catch (err: any) {
      setErrorModal({ title: t('error'), message: err?.message || t('something_went_wrong') })
    }
  }

  const handleRemoveCartItem = async (cartItemId: string) => {
    try {
      // Warranty only makes sense alongside a device — removing the device
      // (any product not sourced from the accessories category) takes any
      // Extended Warranty items with it.
      const removedItem = (items || []).find((ci: any) => String(ci.id) === String(cartItemId))
      const removedProduct = removedItem
        ? products.find((p) => String(getProductId(p)) === String(removedItem.product_id))
        : undefined
      const isRemovingDevice = !!removedProduct && removedProduct._sourceCategory !== '24'

      const idsToDelete = [cartItemId]
      if (isRemovingDevice) {
        const warrantyItems = (items || []).filter((ci: any) => {
          if (String(ci.id) === String(cartItemId)) return false
          const p = products.find((pp) => String(getProductId(pp)) === String(ci.product_id))
          return p?.name?.toLowerCase().includes('warranty')
        })
        idsToDelete.push(...warrantyItems.map((ci: any) => String(ci.id)))
      }

      await Promise.all(
        idsToDelete.map((id) => fetch(`${API_URL}/delete/cart/by/${id}`, { method: 'DELETE' }))
      )
      fetchCart()
      toast({ title: t('success'), description: t('item_removed') })
    } catch (err: any) {
      setErrorModal({ title: t('error'), message: err?.message || t('something_went_wrong') })
    }
  }

  const handleInCartQtyChange = async (product: Product, delta: number) => {
    const pid = getProductId(product)
    const ci = (items || []).find((c: any) => String(c.product_id) === String(pid))
    if (!ci) return
    const newQty = (ci.quantity || 1) + delta
    if (newQty < 1) return

    if (delta > 0) {
      const deviceAvailable = txnStats?.device?.[0]?.available
      if (deviceAvailable !== undefined && newQty > deviceAvailable) {
        setErrorModal({ title: t('error'), message: t('max_quantity_reached') })
        return
      }
      if (ci.moduleIds && txnStats?.module?.[0]?.available !== undefined) {
        const moduleCount = ci.moduleIds.split(',').filter(Boolean).length
        if (newQty * moduleCount > txnStats.module[0].available) {
          setErrorModal({ title: t('error'), message: t('max_module_quantity') })
          return
        }
      }
    }

    setUpdatingModules((u) => ({ ...u, [pid]: true }))
    try {
      const res = await fetch(
        `${API_URL}/distributor/update/cart/by/${localStorage.getItem('user')}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cart_ids: [ci.id],
            quantities: [delta],
            site_id: SITE_ID,
          }),
        }
      )
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message)
      fetchCart()
    } catch (err: any) {
      setErrorModal({ title: t('error'), message: err?.message || t('something_went_wrong') })
      fetchCart()
    } finally {
      setUpdatingModules((u) => ({ ...u, [pid]: false }))
    }
  }

  const handleAddAccessoryToCart = (product: Product) => {
    let defaultModules: Module[] = []
    if (product.module_id) {
      const bundledIds = product.module_id.split(',').map((id) => id.trim()).filter(Boolean)
      defaultModules = modules.filter((m) => bundledIds.includes(String(m._id || m.id)))
    }
    handleModulesSelected(defaultModules, product)
  }

  const handleUpdateModules = async (pid: string, moduleIds: string[]) => {
    setUpdatingModules((prev) => ({ ...prev, [pid]: true }))
    try {
      const res = await fetch(`${API_URL}/distributor/cart/update-modules`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: localStorage.getItem('user') || '',
          product_id: pid,
          moduleIds,
          site_id: SITE_ID,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Something went wrong')
      fetchCart()
      toast({ title: t('success'), description: data?.message || t('modules_updated') })
    } catch (err: any) {
      setErrorModal({ title: t('error'), message: err?.message || t('something_went_wrong') })
    } finally {
      setUpdatingModules((prev) => ({ ...prev, [pid]: false }))
    }
  }

  const toggleModule = (pid: string, moduleId: string, cartModuleIds: string[]) => {
    const current = moduleSelections[pid] ?? [...cartModuleIds]
    const next = current.includes(moduleId)
      ? current.filter((id) => id !== moduleId)
      : [...current, moduleId]
    setModuleSelections((prev) => ({ ...prev, [pid]: next }))
    handleUpdateModules(pid, next)
  }

  const handleModulesSelected = async (selectedModules: Module[], productOverride?: Product) => {
    const product = productOverride ?? selectedProduct
    if (!product) return
    try {
      const pid = getProductId(product)
      const qty = getQty(pid) || 1
      const moduleIds = selectedModules.map((m) => m._id || m.id)

      const res = await fetch(`${API_URL}/distributor/add-to-cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: localStorage.getItem('user') || '',
          product_ids: [pid],
          moduleIds,
          quantities: [qty],
          site_id: SITE_ID,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Something went wrong')

      localStorage.setItem('user', data.user_id)
      setShowModuleSelector(false)
      setSelectedProduct(null)
      setQuantities((q) => ({ ...q, [pid]: 0 }))
      toast({ title: t('success'), description: data?.message || t('modules_added') })
      fetchCart()
    } catch (err: any) {
      setErrorModal({ title: t('error'), message: err?.message || t('something_went_wrong') })
    }
  }

  // ─── Computed module state ────────────────────────────────────────────────────

  const findModuleByKeyword = (keyword: string) =>
    modules.find((m) =>
      m.name.toLowerCase().replace(/\s+/g, '').includes(keyword.toLowerCase().replace(/\s+/g, ''))
    )

  // Any distributor product not already covered by a curated row above —
  // rendered automatically so new products don't need a code change to appear.
  // Only the specific product each curated row actually resolves to (via matchCuratedProduct)
  // is excluded from the dynamic list — not every product whose name merely contains
  // the same keyword, so e.g. a second "...Basic..." product still gets its own row.
  const curatedMatchedIds = [...CAPNOGO_PRODUCTS, ...SYSTEM_PRODUCTS]
    .map((p) => matchCuratedProduct(p))
    .filter((p): p is Product => !!p)
    .map((p) => String(getProductId(p)))

  const dynamicProducts = products.filter((p) => {
    const pid = String(getProductId(p))
    if (ACCESSORY_PRODUCT_IDS.includes(pid)) return false
    return !curatedMatchedIds.includes(pid)
  })
  // Category 22 → shown alongside the CapnoGO/System rows; category 24 → treated as an accessory
  const dynamicCapnoGoProducts = dynamicProducts.filter((p) => p._sourceCategory !== '24')
  const dynamicAccessoryProducts = dynamicProducts.filter((p) => p._sourceCategory === '24')



  const mainCartEntry = (() => {
    const allProducts = [...CAPNOGO_PRODUCTS, ...SYSTEM_PRODUCTS]
    for (const sp of allProducts) {
      const apiProd = matchCuratedProduct(sp)
      if (!apiProd) continue
      const pid = getProductId(apiProd)
      const ci = (items || []).find((c: any) => String(c.product_id) === String(pid))
      if (ci) return { pid, cartItem: ci }
    }
    for (const dp of dynamicCapnoGoProducts) {
      const pid = getProductId(dp)
      const ci = (items || []).find((c: any) => String(c.product_id) === String(pid))
      if (ci) return { pid, cartItem: ci }
    }
    return null
  })()

  const mainPid = mainCartEntry?.pid ?? null
  const mainProductId = mainCartEntry ? String(mainCartEntry.cartItem.product_id) : null
  const mainProduct = mainProductId ? products.find((p) => String(getProductId(p)) === mainProductId) : undefined
  const mainCartModuleIds: string[] = mainCartEntry?.cartItem.moduleIds
    ? mainCartEntry.cartItem.moduleIds.split(',').map((id: string) => id.trim()).filter(Boolean)
    : []
  const mainModuleIds = mainPid ? (moduleSelections[mainPid] ?? mainCartModuleIds) : mainCartModuleIds
  const hasMainCartItem = !!mainCartEntry
  // Extended Warranty is capped to the quantity of the CapnoGO device in the cart —
  // one warranty per device, so quantity can never exceed the device's cart quantity.
  const mainDeviceQty = mainCartEntry?.cartItem.quantity || 0

  const ADVANCED_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE']
  const PROFESSIONAL_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE','MANAGEMENT_MODULE','TRAINER_MODULE', 'HRV_MODULE']
  const GROUP_SYSTEM_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE','CLIENTS_MODULE','GROUP_MODULE','MANAGEMENT_MODULE']

  // ─── Render helpers ──────────────────────────────────────────────────────────

  const SlideLink = ({
    label,
    slideNums,
    note,
    underline = true,
    underlineLast = false,
    onClick,
  }: {
    label: string
    slideNums: number[]
    note?: string
    underline?: boolean
    underlineLast?: boolean
    onClick?: () => void
  }) => {
    const words = label.split(' ')
    const lastWord = words[words.length - 1]
    const beforeLast = words.slice(0, -1).join(' ')
    const content = (
      <>
        {underlineLast
          ? <>{beforeLast && <>{beforeLast} </>}<span className="underline underline-offset-2">{lastWord}</span></>
          : underline
            ? <><span className="underline underline-offset-2">{words[0]}</span>{words.length > 1 ? ' ' + words.slice(1).join(' ') : ''}</>
            : label}
        {note && <span className="ml-1 text-xs text-gray-500 no-underline font-normal">({t(note)})</span>}
      </>
    )

    if (slideNums.length === 0) {
      if (onClick) {
        return (
          <button
            onClick={onClick}
            className="cursor-pointer text-left hover:text-brand-dark transition-colors font-medium text-sm"
          >
            <span className="underline underline-offset-2">{words[0]}</span>{words.length > 1 ? ' ' + words.slice(1).join(' ') : ''}
            {note && <span className="ml-1 text-xs text-gray-500 no-underline font-normal">({t(note)})</span>}
          </button>
        )
      }
      return <span className="text-left font-medium text-sm">{label}{note && <span className="ml-1 text-xs text-gray-500 font-normal">({t(note)})</span>}</span>
    }

    return (
      <button
        onClick={() => setActiveSlides(slideNums)}
        className="cursor-pointer text-left hover:text-brand-dark transition-colors font-medium text-sm"
      >
        {content}
      </button>
    )
  }

  const ProductRow = ({ item }: { item: CartProduct }) => {
    const apiProduct = item.product ?? matchCuratedProduct(item)
    const pid = apiProduct ? getProductId(apiProduct) : undefined
    const qty = pid ? getQty(pid) : 0
    const price = apiProduct ? apiProduct.price : null
    const isEsport = item.nameKeyword === 'e-sport'
    const isAccessory = item.nameKeyword === 'capnosensor' || item.nameKeyword === 'warranty'
    const isWarranty = item.nameKeyword === 'warranty'
    const warrantyMaxQty = mainDeviceQty

    const cartItem = pid ? (items || []).find((ci: any) => String(ci.product_id) === String(pid)) : undefined
    const isInCart = !!cartItem
    const cartQty = cartItem?.quantity || 0

    if (price == null || price <= 0) return null

    return (
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="flex items-baseline gap-2 flex-wrap">
          <SlideLink
            label={item.label}
            slideNums={item.slideNums}
            note={item.note}
            underline={item.underline}
            underlineLast={item.underlineLast}
            onClick={apiProduct?.description ? () => setDescProduct(apiProduct) : undefined}
          />
          <span className="text-gray-600 font-semibold text-sm">
            {item.nameKeyword === 'group' && price != null && <span className=" text-xs text-gray-500 no-underline font-normal">({t('note_each_capnogo_range')})</span>}
          </span>
        </div>

        {apiProduct && pid && (
          <div className="flex items-center gap-2 flex-wrap">
            {isInCart ? (
              <>
                <span className="text-gray-600 font-semibold text-sm">
              {price != null ? `${getCurrencySymbol(distributorDetail?.selected_currency)}${price.toLocaleString()}.00` : item.price}
              </span>
                <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => handleInCartQtyChange(apiProduct, -1)}
                    disabled={cartQty <= 1 || updatingModules[pid]}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center text-gray-400 hover:text-brand hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-bold"
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-semibold text-gray-800">{cartQty}</span>
                  <button
                    onClick={() => {
                      if (isWarranty && cartQty >= warrantyMaxQty) {
                        setErrorModal({ title: t('error'), message: t('warranty_max_quantity') })
                        return
                      }
                      handleInCartQtyChange(apiProduct, 1)
                    }}
                    disabled={updatingModules[pid]}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center text-brand hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-bold"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => router.push('/cart')}
                  className="cursor-pointer flex items-center gap-1 bg-brand text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-brand-dark transition-colors"
                >
                  <CartIcon className="w-3 h-3 mr-0.5" />
                  {t('view_cart')}
                </button>
                <div className="relative group/remove">
                  <button
                    onClick={() => handleRemoveCartItem(String(cartItem.id))}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center text-red-500 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <span className="capitalize pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover/remove:block text-xs bg-gray-800 text-white px-2 py-0.5 rounded whitespace-nowrap z-10">
                    {t('remove')}
                  </span>
                </div>
              </>
            ) : (
              <>
              <span className="text-gray-600 font-semibold text-sm">
              {price != null ? `${getCurrencySymbol(distributorDetail?.selected_currency)}${price.toLocaleString()}.00` : item.price}
              </span>
                <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => updateQty(pid, -1)}
                    disabled={qty === 0 || isEsport}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center text-gray-400 hover:text-brand hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-bold"
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-semibold text-gray-800">{qty}</span>
                  <button
                    onClick={() => {
                      if (isWarranty && qty >= warrantyMaxQty) {
                        setErrorModal({
                          title: t('error'),
                          message: warrantyMaxQty === 0 ? t('warranty_requires_device') : t('warranty_max_quantity'),
                        })
                        return
                      }
                      updateQty(pid, 1)
                    }}
                    disabled={isEsport}
                    className="cursor-pointer w-7 h-7 flex items-center justify-center text-brand hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm font-bold"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => {
                    if (isWarranty && qty > warrantyMaxQty) {
                      setErrorModal({
                        title: t('error'),
                        message: warrantyMaxQty === 0 ? t('warranty_requires_device') : t('warranty_max_quantity'),
                      })
                      return
                    }
                    isAccessory ? handleAddAccessoryToCart(apiProduct) : handleAddToCart(apiProduct)
                  }}
                  disabled={qty === 0 || isEsport}
                  className="cursor-pointer flex items-center gap-1 bg-brand text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-brand-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  {t('add_to_cart')}
                </button>
                <div className="relative group/remove">
                  <button
                    onClick={() => handleRemoveCartItem(String(cartItem.id))}
                    className="cursor-pointer w-6 h-6 flex items-center justify-center text-red-500 bg-transparent hover:transparent rounded-md transition-colors"
                  >
                  </button>

                </div>
              </>
            )}
          </div>
        )}
      </div>
    )
  }

  const hasVisibleAccessories = ['capnosensor', 'warranty'].some((keyword) => {
    const p = matchProduct(keyword)
    return p && p.price != null && p.price > 0
  }) || dynamicAccessoryProducts.some((p) => p.price != null && p.price > 0)

  // ─── Render ───────────────────────────────────────────────────────────────────

  if (productsLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2Icon className="size-10 animate-spin text-black" />
      </div>
    )
  }

  return (
    <div className={`bg-white ${items && items.length > 0 ? 'pb-20' : ''}`}>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4`}>

        {/* <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-black hover:border-purple-200 transition mb-4"
        >
          <ArrowLeft className="size-4" />
          {t('back')}
        </Link> */}
   {/* <div className="mb-6 space-y-3 text-center">
          {distributorDetail?.announcement_enabled == '1' && distributorDetail?.announcement_desc && (
            <p className="inline-block whitespace-pre-line text-[13px] font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-1.5">
              {distributorDetail.announcement_desc}
            </p>
          )}
          </div> */}
          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       <div className="grid md:grid-cols-2 gap-4 lg:gap-6 items-start">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[rgb(77,0,77)]">{t('hero_title')}</h1>
                    <p className="mt-1 text-sm text-black">
                      {t('hero_desc_line1')}
                      <br/>
                      {t('hero_desc_line2')}
                    </p>
                    <p className="mt-1 italic font-semibold text-black">{t('hero_years_in_development')}</p>
      
                    <div className="mt-3 md:w-fit  rounded-md bg-white/10 p-4 text-sm text-black leading-snug ring-1 ring-black/15 backdrop-blur-sm">
                      <p>{t('hero_promo_line1')}</p>
                      <p>{t('hero_promo_line2')}</p>
                      <p>{t('hero_promo_line3')}</p>
                      <p className="mt-2">{t('hero_promo_line4')}</p>
                      <p>{t('hero_promo_line5')}</p>
                      <p>{t('hero_promo_line6')}</p>
                    </div>
                  </div>
      
                  <div className="relative flex justify-center md:justify-end items-center">
                    <ProductGallery />
                  </div>
                </div>
                </div>

        <div className="mt-3 space-y-3 text-center">
         
          {/* <h1 className="text-xl font-bold text-gray-900">{t('capnogo_shopping_cart')}</h1> */}
          <div className="space-y-2 text-sm leading-snug text-gray-600">
            <p className="text-gray-600 text-sm italic">
              {t('shopping_cart_intro_1')} {t('shopping_cart_intro_2')}<br />
              {t('shopping_cart_intro_4')} {t('shopping_cart_intro_5')}<br />
              {t('shopping_cart_intro_6')}
            </p>
            
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[60%_40%] gap-10 items-start">
          {/* Left — product listing */}
          <div className="space-y-2 text-sm mt-1">

            {/* The CapnoGO */}
            <section>
              <h2 className="font-bold text-gray-900 text-base">
                The CapnoGO™
                <span className="block sm:inline sm:before:content-['_'] mt-0.5 sm:mt-0 text-[12px] italic font-semibold text-gray-500">
                  {t('click_product_description')}
                </span>
              </h2>
              <small className="text-gray-600  ">
                {customerLogin ? (
                  <>
                    Logged in as {[customerLogin.user?.firstname, customerLogin.user?.lastname].filter(Boolean).join(' ') || customerLogin.user?.email}.{' '}
                    <a href="#" onClick={(e) => { e.preventDefault(); setShowUpgradeLogin(true) }} className="text-blue-500 hover:text-blue-600">{t('click_here')}</a> to manage your modules.
                  </>
                ) : (
                  <>
                    {t('existing_customer_prefix')} <a href="#" onClick={(e) => { e.preventDefault(); setShowUpgradeLogin(true) }} className="text-blue-500 hover:text-blue-600">{t('click_here')}</a> {t('existing_customer_suffix')}
                  </>
                )}
              </small>


              <div className="space-y-0.5 border-t border-gray-200 pt-2 mt-2">
                {CAPNOGO_PRODUCTS.map((item) => (
                  <ProductRow key={item.label} item={item} />
                ))}
                 {SYSTEM_PRODUCTS.map((item) => (
                  <ProductRow key={item.label} item={item} />
                ))}
                {dynamicCapnoGoProducts.map((p) => (
                  <ProductRow key={getProductId(p)} item={{ label: p.name, slideNums: [], product: p }} />
                ))}
              </div>
            </section>

            {/* Accessories */}
            {hasVisibleAccessories && (
              <section>
                <h2 className="font-bold text-gray-900 text-base border-b border-gray-200 pb-1 mb-3">{t('accessories')}</h2>

                <div className="space-y-0.5">
                  <ProductRow
                    item={{ label: 'CapnoSensor™, pack of 5', price: '$295.00', slideNums: [31], nameKeyword: 'capnosensor', underline: true }}
                  />
                  <ProductRow
                    item={{ label: 'Extended Warranty 2 yrs & damage', price: '$145.00', slideNums: [34], nameKeyword: 'warranty', underline: true }}
                  />
                  {dynamicAccessoryProducts.map((p) => (
                    <ProductRow key={getProductId(p)} item={{ label: p.name, slideNums: [], product: p }} />
                  ))}
                </div>
              </section>
            )}

            {/* Important information */}
            <section>
              <h2 className="font-bold text-gray-900 text-base border-b border-gray-200 pb-1 mb-3">{t('important_information')}</h2>
              <div className="space-y-1 ">
                {INFO_LINKS.map((info) => (
                  <div key={info.label}>
                    <SlideLink label={info.label} slideNums={info.slideNums} />
                  </div>
                ))}
              </div>
            </section>
          </div>

           {/*Right - CapnoModules */}
        <section className='mt-5 w-full'>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-gray-200 pb-1">
            <h2 className="font-bold text-gray-900 text-base">CapnoModules™</h2>
             <p className="text-gray-600 text-xs font-bold">({t('all_application_modules')} {getCurrencySymbol(distributorDetail?.selected_currency)}{parseFloat(modulePrices)?.toFixed(2)})</p>
          </div>
            {!hasMainCartItem && (
              <p className="text-[12px] text-amber-600 bg-amber-50 border border-amber-200 rounded-md px-2 py-1 mt-2 inline-flex">
                {t('select_system_first')}
              </p>
            )}


          {(() => {
            const renderModuleRow = (m: typeof MODULE_LINKS[number]) => {
              const apiModule = m.moduleKeyword ? findModuleByKeyword(m.moduleKeyword) : undefined
              const mId = apiModule ? String(apiModule._id || apiModule.id) : undefined
              const always = m.moduleKeyword === 'basic' || m.moduleKeyword === 'report'
              const isEsportEntry = m.moduleKeyword === 'e-sport'
              const isIncludedForProduct = (() => {
                if (!mainProductId) return false
                if (mainProductId === '133') return !!apiModule && PROFESSIONAL_MODULE_ENUMS.includes(apiModule.module_enum || '')
                if (mainProductId === '134') return !!apiModule && GROUP_SYSTEM_MODULE_ENUMS.includes(apiModule.module_enum || '')
                if (mainProductId === '132') return !!apiModule && ADVANCED_MODULE_ENUMS.includes(apiModule.module_enum || '')
                if (mainProduct?.module_id) {
                  const bundledIds = mainProduct.module_id.split(',').map((id) => id.trim())
                  return !!mId && bundledIds.includes(mId)
                }
                return false
              })()
              const checked = always || (mId ? mainModuleIds.includes(mId) : false)
              const showCb = hasMainCartItem && (!!mId || always)
              const cbUpdating = mainPid ? (updatingModules[mainPid] || false) : false
              const cbDisabled = always || cbUpdating || isEsportEntry || isIncludedForProduct

              return (
                <div key={m.label} className="flex items-center gap-2">
                  {showCb && (
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={cbDisabled}
                      onChange={() => {
                        if (!cbDisabled && mId && mainPid) {
                          // Guard: Group/Trainer require Management to be checked first
                          const needsManagement = (m.moduleKeyword === 'group' || m.moduleKeyword === 'trainer') && !checked
                          if (needsManagement) {
                            const mgmtModule = findModuleByKeyword('management')
                            const mgmtId = mgmtModule ? String(mgmtModule._id || mgmtModule.id) : undefined
                            const mgmtChecked = mgmtId ? mainModuleIds.includes(mgmtId) : false
                            if (!mgmtChecked) {
                              setManagementWarning(true)
                              return
                            }
                          }
                          // Cascade: unchecking Management also removes Group & Trainer
                          if (m.moduleKeyword === 'management' && checked) {
                            const groupModule = findModuleByKeyword('group')
                            const trainerModule = findModuleByKeyword('trainer')
                            const dependentIds = [groupModule, trainerModule]
                              .filter(Boolean)
                              .map((mod) => String(mod!._id || mod!.id))
                            const current = moduleSelections[mainPid] ?? [...mainCartModuleIds]
                            const next = current.filter((id) => id !== mId && !dependentIds.includes(id))
                            setModuleSelections((prev) => ({ ...prev, [mainPid]: next }))
                            handleUpdateModules(mainPid, next)
                            return
                          }
                          toggleModule(mainPid, mId, mainCartModuleIds)
                        }
                      }}
                      className="w-3.5 h-3.5 accent-brand flex-shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  )}
                  <SlideLink label={m.label} slideNums={m.slideNums} note={m.note} />
                </div>
              )
            }

            return (
              <div className="space-y-1.5 flex flex-col items-start mt-2">
                {MODULE_LINKS.map((m) => renderModuleRow(m))}
              </div>
            )
          })()}
            </section>
        </div>

     
      </div>

      {/* Slide modal */}
      {activeSlides && (
        <SlideModal slideNums={activeSlides} onClose={() => setActiveSlides(null)} />
      )}

      {/* Dynamic product description modal */}
      {descProduct && (
        <ProductDescriptionModal product={descProduct} onClose={() => setDescProduct(null)} />
      )}

      {/* Module selector */}
      {showModuleSelector && selectedProduct && (
        <ModuleSelector
          product={selectedProduct}
          availableModules={modules}
          loadingModules={loadingModules}
          quantity={getQty(getProductId(selectedProduct)) || 1}
          onConfirm={handleModulesSelected}
          onCancel={() => setShowModuleSelector(false)}
        />
      )}

      <WarningPopup open={warningOpen} onClose={() => setWarningOpen(false)} onClearCart={handleClearCart} />


      {showUpgradeLogin && (
        <UpgradeLoginFlow
          modules={modules}
          onClose={() => setShowUpgradeLogin(false)}
          onLoginSuccess={setCustomerLogin}
          onLogout={() => setCustomerLogin(null)}
        />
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

      <ManagementWarningModal open={managementWarning} onClose={() => setManagementWarning(false)} />

      {/* Fixed bottom cart bar */}
      {items && items.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-md text-gray-500">{items.length} {items.length === 1 ? t('item') : t('items')}</span>
              <span className="text-lg text-black font-bold">{t('total')}:</span>
              <span className="text-lg font-bold text-gray-900">
                {getCurrencySymbol(distributorDetail?.selected_currency)}{items.reduce((sum: number, item: any) => sum + Number(item.total_price || 0), 0).toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => router.push('/cart')}
              className="cursor-pointer flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              <CartIcon className="w-4 h-4" />
              <span className="hidden sm:inline">{t('view_cart')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
