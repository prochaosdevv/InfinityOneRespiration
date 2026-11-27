'use client'

import { X } from 'lucide-react'
import { useLanguage } from '@/context/language-context'

interface ManagementWarningModalProps {
  open: boolean
  onClose: () => void
}

export default function ManagementWarningModal({ open, onClose }: ManagementWarningModalProps) {
  const { t } = useLanguage()
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-black px-6 py-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg font-bold">!</span>
            </div>
            <p className="text-sm font-bold text-white">{t('management_module_required_title')}</p>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-6 py-5">
          <p className="text-sm text-gray-700 leading-relaxed">
            {t('management_module_required_message')}
          </p>
        </div>
        <div className="px-6 pb-5 flex justify-end">
          <button
            onClick={onClose}
            className="cursor-pointer px-5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white font-semibold text-sm transition-colors"
          >
            {t('ok')}
          </button>
        </div>
      </div>
    </div>
  )
}
