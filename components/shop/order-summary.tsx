'use client'

import ItemDetails from './item-details'
import { useLanguage } from '@/context/language-context'
import { Button } from '@/components/ui/shop-button'
import { Input } from '@/components/ui/input'
import { useCart } from '@/context/cart-context'
import { getCurrencySymbol } from '@/lib/shop/currency'

interface OrderSummaryProps {
  items: any[]
  subtotal: number | string
  shipping: number | null
  shippingType?: string
  deliveryDate?: string | null
  totalAmount: number | null
  itemTotalAmount: number | null
  taxAmount?: number
  discountCode?: string
  onDiscountCodeChange?: (v: string) => void
  onApplyDiscount?: () => void
  discountLoading?: boolean
  discountError?: string | null
  discountAmount?: number
  appliedDiscountCode?: string
  onClearDiscount?: () => void
}

export default function OrderSummary({
  items,
  subtotal,
  shipping,
  shippingType,
  deliveryDate,
  totalAmount,
  itemTotalAmount,
  taxAmount = 0,
  discountCode,
  onDiscountCodeChange,
  onApplyDiscount,
  discountLoading,
  discountError,
  discountAmount = 0,
  appliedDiscountCode,
  onClearDiscount,
}: OrderSummaryProps) {
  const { t } = useLanguage()
  const { distributorDetail } = useCart()
  return (
    <div className="border border-gray-300 rounded-lg p-6 h-fit">
      <h3 className="text-lg font-bold text-brand mb-4">
        {t('order_summary')} ({items.length}{' '}
        {items.length === 1
          ? t('item')
          : t('items')}
        )
      </h3>

      <hr className="mb-4" />

      <div className="space-y-4 mb-4 max-h-[350px] overflow-y-auto pr-2">
        {items.map((item) => (
          <ItemDetails
            key={item.id}
            item={item}
          />
        ))}
      </div>

      <hr className="mb-4" />

      {onApplyDiscount && (
        <div className="mb-4 space-y-2">
          <div className="flex gap-2">
            <Input
              value={discountCode || ''}
              onChange={e => onDiscountCodeChange?.(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && onApplyDiscount()}
              placeholder={t('discount_code') || 'Discount code'}
              className="flex-1 border-gray-300 text-sm h-9"
              disabled={discountLoading}
            />
            <Button
              onClick={onApplyDiscount}
              disabled={discountLoading || !discountCode?.trim()}
              className="bg-brand hover:bg-brand-dark text-white text-sm px-4 h-9"
            >
              {discountLoading ? '...' : t('apply') || 'Apply'}
            </Button>
          </div>
          {discountError && (
            <p className="text-xs text-red-500">{discountError}</p>
          )}
          {appliedDiscountCode && discountAmount > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-xs text-green-600">
                {t('code_applied') || `Code "${appliedDiscountCode}" applied!`}
              </p>
              {onClearDiscount && (
                <button
                  onClick={onClearDiscount}
                  className="text-xs text-gray-400 hover:text-red-500 underline cursor-pointer"
                >
                  {t('clear') || 'Clear'}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-700">
            {t('subtotal')}
          </span>

          <span className="font-semibold">
            {getCurrencySymbol(distributorDetail?.selected_currency)}{' '}
            {Number(
              itemTotalAmount ??
                subtotal ??
                0
            ).toFixed(2)}
          </span>
        </div>

        {shipping !== null && (
          <div className="flex justify-between">
            <span className="text-gray-700">
              {t('shipping')}{shippingType ? ` (${shippingType})` : ''}
            </span>

            <span className="font-semibold">
              {getCurrencySymbol(distributorDetail?.selected_currency)}{' '}
              {Number(shipping).toFixed(2)}
            </span>
          </div>
        )}

        {taxAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-700">{t('tax')}</span>
            <span className="font-semibold">
              {getCurrencySymbol(distributorDetail?.selected_currency)}{' '}
              {taxAmount.toFixed(2)}
            </span>
          </div>
        )}

        {discountAmount > 0 && (
          <div className="flex justify-between items-start gap-3 text-green-600">
            <span>
              {t('discount') || 'Discount'}
              {appliedDiscountCode ? ` (${appliedDiscountCode})` : ''}
            </span>
            <span className="font-semibold whitespace-nowrap">
              -{getCurrencySymbol(distributorDetail?.selected_currency)} {discountAmount.toFixed(2)}
            </span>
          </div>
        )}

        <hr />

        <div className="flex justify-between text-lg font-bold text-gray-900">
          <span>{t('total_amount')}</span>

          <span>
            {getCurrencySymbol(distributorDetail?.selected_currency)}{' '}
            {Math.max(
              0,
              Number(totalAmount ?? subtotal ?? 0) + taxAmount - discountAmount
            ).toFixed(2)}
          </span>
        </div>

        {shipping !== null && deliveryDate && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">{t('expected_delivery_date')}</span>
            <span className="font-semibold">{deliveryDate}</span>
          </div>
        )}
      </div>
    </div>
  )
}
