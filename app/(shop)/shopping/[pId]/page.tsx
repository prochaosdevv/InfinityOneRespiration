'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { getCart } from '@/lib/shop/cart-service'
import { API_URL, SITE_ID } from '@/config'
import Header from '@/components/header'
import WarningPopup from '@/components/shop/warning-popup'
import { Spinner } from '@/components/ui/spinner'

interface Product {
  id: string
  _id?: string
  name: string
  price: number
  module_id?: string   // comma-separated module ids bundled with this product
}

interface Module {
  id: string
  _id?: string
  name: string
}

const ACCESSORY_PRODUCT_IDS = ['136', '137']

const getProductId = (p: Product) => p._id || p.id

// pId (the product id) is a genuinely dynamic route param — unlike the site
// id, it identifies a specific product and differs per link, so it stays a
// real URL segment here.
export default function AutoAddProductToCartPage() {
  const params = useParams()
  const router = useRouter()
  const { fetchCart } = useCart()

  const pId = String(params?.pId || '')

  const [status, setStatus] = useState<'loading' | 'error'>('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [warningOpen, setWarningOpen] = useState(false)
  const [pendingProduct, setPendingProduct] = useState<Product | null>(null)
  const startedRef = useRef(false)
  const cartItemsRef = useRef<any[]>([])
  const pendingModuleIdsRef = useRef<string[]>([])

  useEffect(() => {
    if (!pId || startedRef.current) return
    startedRef.current = true
    addProductToCart()
  }, [pId])

  const addToCart = async (product: Product, moduleIds: string[]) => {
    const pid = getProductId(product)
    try {
      const res = await fetch(`${API_URL}/distributor/add-to-cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: localStorage.getItem('user') || '',
          product_ids: [pid],
          moduleIds,
          quantities: [1],
          site_id: SITE_ID,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.message || 'Something went wrong')

      localStorage.setItem('user', data.user_id)
      await fetchCart()
      router.replace('/cart')
    } catch (err: any) {
      setErrorMessage(err?.message || 'Something went wrong')
      setStatus('error')
    }
  }

  const addProductToCart = async () => {
    try {
      const [res22, modulesRes] = await Promise.all([
        fetch(`${API_URL}/get/system/product/22/${SITE_ID}`),
        fetch(`${API_URL}/get/all/modules`),
      ])
      const [data22, modulesData] = await Promise.all([
        res22.json(),
        modulesRes.json(),
      ])
      const list22 = data22?.products || data22?.data || data22 || []
      const modules: Module[] = modulesData?.modules || modulesData?.data || modulesData || []

      const product = list22.find((p: Product) => String(getProductId(p)) === pId)
      if (!product) {
        setErrorMessage('Product not found')
        setStatus('error')
        return
      }

      const productId = String(getProductId(product))
      const isAccessory = ACCESSORY_PRODUCT_IDS.includes(productId)

      if (isAccessory) {
        const bundledIds = product.module_id
          ? product.module_id.split(',').map((id: string) => id.trim()).filter(Boolean)
          : []
        const accessoryModules = modules.filter((m) => bundledIds.includes(String(m._id || m.id)))
        await addToCart(product, accessoryModules.map((m) => m._id || m.id))
        return
      }

      const cartResult = await getCart()
      const cartItems = cartResult?.data || []
      cartItemsRef.current = cartItems
      const existing = cartItems.find((ci: any) => String(ci.product_id) === productId)

      if (existing) {
        const moduleIds = existing.moduleIds
          ? existing.moduleIds.split(',').map((id: string) => id.trim())
          : []
        await addToCart(product, moduleIds)
        return
      }

      // A module is bundled ("included") when its id is listed in the product's own module_id
      const bundledIds = product.module_id
        ? product.module_id.split(',').map((id: string) => id.trim()).filter(Boolean)
        : []
      const defaultModules = modules.filter((m) => bundledIds.includes(String(m._id || m.id)))
      const defaultModuleIds = defaultModules.map((m) => m._id || m.id)

      const hasNonAccessory = cartItems.some(
        (ci: any) => !ACCESSORY_PRODUCT_IDS.includes(String(ci.product_id))
      )

      if (hasNonAccessory) {
        setPendingProduct(product)
        pendingModuleIdsRef.current = defaultModuleIds
        setWarningOpen(true)
        setStatus('loading')
        return
      }

      await addToCart(product, defaultModuleIds)
    } catch (err: any) {
      setErrorMessage(err?.message || 'Something went wrong')
      setStatus('error')
    }
  }

  const handleClearCartAndAdd = async () => {
    if (!pendingProduct) return
    try {
      const cartItems = cartItemsRef.current
      await Promise.all(
        cartItems.map((item: any) =>
          fetch(`${API_URL}/delete/cart/by/${item.id}`, { method: 'DELETE' })
        )
      )
      setWarningOpen(false)
      await addToCart(pendingProduct, pendingModuleIdsRef.current)
    } catch (err: any) {
      setErrorMessage(err?.message || 'Something went wrong')
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-[var(--site-header-height,6.25rem)]">
      <Header />

      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        {status === 'loading' && !warningOpen && (
          <div className="flex flex-col items-center gap-3">
            <Spinner className="size-8 text-brand" />
            <p className="text-gray-600 text-sm">Adding item to your cart...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center gap-4 max-w-md w-full text-center">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <X className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Couldn't add item to cart</h2>
            <p className="text-gray-500 text-sm">{errorMessage}</p>
            <button
              onClick={() => router.push('/shopping')}
              className="cursor-pointer px-5 py-2 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-sm transition-colors"
            >
              Back to shopping cart
            </button>
          </div>
        )}
      </div>

      <WarningPopup
        open={warningOpen}
        onClose={() => {
          setWarningOpen(false)
          router.push('/shopping')
        }}
        onClearCart={handleClearCartAndAdd}
      />
    </main>
  )
}
