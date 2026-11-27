'use client'

import { useState } from 'react'
import { API_URL } from '@/config'
import { useLanguage } from '@/context/language-context'

export interface ShippingOption {
  full_name: string
  total_charge: string | number
  delivery_date?: string
}

export interface ShippingChangeResult {
  name: string
  shipping: number
  itemTotal: number
  total: number
  deliveryDate?: string
}

interface ChangeShippingProps {
  options: ShippingOption[]
  orderId: string | null
  selected: string
  currencySymbol: string
  onChanged: (result: ShippingChangeResult) => void
  onError: (message: string) => void
}

export default function ChangeShipping({
  options,
  orderId,
  selected,
  currencySymbol,
  onChanged,
  onError,
}: ChangeShippingProps) {
  const { t } = useLanguage()
  const [updating, setUpdating] = useState(false)

  const change = async (fullName: string) => {
    if (!orderId || updating || fullName === selected) return

    setUpdating(true)
    try {
      const res = await fetch(`${API_URL}/capno/distributor/change/shipping-option`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId, full_name: fullName }),
      })
      const data = await res.json()

      if (data?.status) {
        onChanged({
          name: fullName,
          shipping: Number(data.total_shippingRate),
          itemTotal: Number(data.totalProductPrice),
          total: Number(data.total_price_with_shipping),
          deliveryDate: data.DeliveryDate,
        })
      } else {
        onError(data?.message || t('execution_error'))
      }
    } catch {
      onError(t('execution_error'))
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className={`space-y-2 ${updating ? 'opacity-60 pointer-events-none' : ''}`}>
      {options.map((option) => (
        <label
          key={option.full_name}
          className="flex items-start gap-2 text-sm text-gray-900 cursor-pointer"
        >
          <input
            type="radio"
            name="shipping-option"
            className="mt-1 accent-brand cursor-pointer"
            checked={selected === option.full_name}
            onChange={() => change(option.full_name)}
          />
          <span>
            {option.full_name} - {currencySymbol}
            {Number(option.total_charge).toFixed(2)}
            {option.delivery_date ? ` (${t('expected_delivery')} ${option.delivery_date})` : ''}
          </span>
        </label>
      ))}
    </div>
  )
}
