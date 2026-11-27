'use client'

import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog'

import { Button } from '@/components/ui/shop-button'
import { Hand } from 'lucide-react'
import { useLanguage } from '@/context/language-context'

interface Props {
  open: boolean
  onClose: () => void
  onClearCart: () => void
}

export default function WarningPopup({
  open,
  onClose,
  onClearCart,
}: Props) {
  const { t } = useLanguage()
  return (
    <Dialog
      open={open}
      onOpenChange={onClose}
    >
      <DialogContent className="max-w-md rounded-2xl">
        <div className="text-center py-4">
          <div className="flex justify-center mb-4">
            <Hand className="w-10 h-10 text-brand rotate-90" />
          </div>

          <p className="text-gray-700 leading-7">
            {t('warning_cart_message')}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <Button
              onClick={onClose}
              className="bg-brand hover:bg-brand-dark cursor-pointer"
            >
              {t('close')}
            </Button>

            <Button
              onClick={onClearCart}
              variant="outline"
              className="border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
            >
              {t('clear_cart')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
