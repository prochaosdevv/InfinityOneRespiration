'use client'

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { getCart } from '@/lib/shop/cart-service'
import { API_URL, SITE_ID } from '@/config'

interface CartContextType {
  items: any[]
  distributorDetail: any
  fetchCart: (userId?: string) => Promise<void>
  fetchDistributorDetail: (
    siteId?: string
  ) => Promise<void>
  getCartTotal: () => number
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
}

const CartContext = createContext<
  CartContextType | undefined
>(undefined)

export function CartProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [items, setItems] = useState<
    any[]
  >([])

  const [
    distributorDetail,
    setDistributorDetail,
  ] = useState<any>(null)

  const [cartOpen, setCartOpen] =
    useState(false)

  useEffect(() => {
    fetchCart()
    // This integration targets a single fixed site (SITE_ID), unlike the
    // reference multi-tenant app where each page resolved the site id from
    // its own [id] URL param and re-fetched distributor detail per route.
    fetchDistributorDetail()
  }, [])

  const fetchCart = async (
    userId?: string
  ) => {
    try {
      const result = await getCart(
        userId
      )

      setItems(
        result?.data || []
      )
    } catch (error) {
      console.log(
        'Fetch cart error:',
        error
      )
    }
  }

  const fetchDistributorDetail =
    async (siteId: string = SITE_ID || '') => {
      if (!siteId) return

      try {
        const response = await fetch(
          `${API_URL}/get/distributer/by/site/${siteId}`
        )

        const data =
          await response.json()

        if (data?.status) {
          setDistributorDetail(
            data.data
          )
        }
      } catch (error) {
        console.log(
          'Distributor detail error:',
          error
        )
      }
    }

  const getCartTotal = () => {
    return items.reduce(
      (total, item) => {
        const modulesCost =
          item.modulesPrices?.reduce(
            (
              sum: number,
              price: number
            ) => sum + price,
            0
          ) || 0

        return (
          total +
          (item.price +
            modulesCost) *
            item.quantity
        )
      },
      0
    )
  }

  return (
    <CartContext.Provider
      value={{
        items,
        distributorDetail,
        fetchCart,
        fetchDistributorDetail,
        getCartTotal,
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context =
    useContext(CartContext)

  if (!context) {
    throw new Error(
      'useCart must be used within a CartProvider'
    )
  }

  return context
}
