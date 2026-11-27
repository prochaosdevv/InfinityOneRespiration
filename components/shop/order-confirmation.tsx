'use client'

import { Button } from '@/components/ui/shop-button'
import { CheckCircle2 } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'

interface OrderConfirmationProps {
  onContinueShopping: () => void
}

export default function OrderConfirmation({
  onContinueShopping,
}: OrderConfirmationProps) {
  const { items, getCartTotal } = useCart()
  const { t } = useLanguage()
  const subtotal = getCartTotal()
  const shipping = 238.80
  const total = subtotal + shipping
  const orderNumber = Math.random().toString(36).substring(2, 10).toUpperCase()
  const today = new Date()
  const deliveryDate = new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000)

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
        </div>
        <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-4">
          {t('order_confirmed')}
        </h1>
        <p className="text-lg text-gray-600">
          {t('thank_you')}
        </p>
      </div>

      {/* Order Details */}
      <div className="border border-gray-200 rounded-lg p-8 mb-8">
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase mb-2 tracking-tight">
              {t('order_number')}
            </h3>
            <p className="text-2xl font-light text-gray-900">{orderNumber}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 uppercase mb-2 tracking-tight">
              {t('expected_delivery')}
            </h3>
            <p className="text-2xl font-light text-gray-900">
              {deliveryDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        <hr className="mb-8" />

        {/* Order Items */}
        <h3 className="text-base font-medium text-gray-900 mb-4">{t('order_items')}</h3>
        <div className="space-y-4 mb-8">
          {items.map((item) => {
            const modulesCost = item.modulesPrices.reduce((sum: number, price: number) => sum + price, 0)
            const itemTotal = (item.price + modulesCost) * item.quantity
            return (
              <div key={item.id} className="flex justify-between items-start pb-4 border-b">
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  {item.selectedModules && item.selectedModules.length > 0 && (
                    <ul className="text-sm text-gray-600 mt-2 ml-4">
                      {item.selectedModules.map((moduleName: string, idx: number) => (
                        <li key={idx}>• {moduleName}</li>
                      ))}
                    </ul>
                  )}
                  <p className="text-sm text-gray-600 mt-1">
                    {t('quantity')}: {item.quantity}
                  </p>
                </div>
                <p className="font-semibold text-gray-900">
                  ${itemTotal.toFixed(2)}
                </p>
              </div>
            )
          })}
        </div>

        <hr className="mb-8" />

        {/* Price Summary */}
        <div className="space-y-3 mb-8">
          <div className="flex justify-between text-gray-700">
            <span>{t('subtotal')}</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>{t('shipping')}</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <hr />
          <div className="flex justify-between text-lg font-medium text-gray-900">
            <span>{t('total_amount')}</span>
            <span className="text-[#a855f7]">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Confirmation Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
        <h3 className="font-medium text-blue-900 mb-2">
          {t('order_confirmation_sent')}
        </h3>
        <p className="text-blue-800 text-sm">
          {t('confirmation_message')}
        </p>
      </div>

      {/* Next Steps */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
        <h3 className="font-medium text-gray-900 mb-4">{t('whats_next')}</h3>
        <ul className="space-y-3 text-gray-700">
          <li className="flex gap-3">
            <span className="text-[#a855f7] font-medium">1.</span>
            <span className="text-sm">{t('payment_processing')}</span>
          </li>
          <li className="flex gap-3">
            <span className="text-[#a855f7] font-medium">2.</span>
            <span className="text-sm">{t('tracking_number')}</span>
          </li>
          <li className="flex gap-3">
            <span className="text-[#a855f7] font-medium">3.</span>
            <span className="text-sm">{t('delivery_by_date')}</span>
          </li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={onContinueShopping}
          className="flex-1 bg-[#a855f7] hover:bg-[#9333ea] text-white transition-colors"
        >
          {t('continue_shopping')}
        </Button>
        <Button
          variant="outline"
          className="flex-1 border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors"
        >
          {t('view_order_details')}
        </Button>
      </div>
    </div>
  )
}
