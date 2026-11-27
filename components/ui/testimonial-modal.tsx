'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'

interface Testimonial {
  quote: string
  name: string
  profession: string
}

interface TestimonialModalProps {
  testimonial: Testimonial | null
  onClose: () => void
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export function TestimonialModal({ testimonial, onClose }: TestimonialModalProps) {
  useEffect(() => {
    if (!testimonial) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [testimonial, onClose])

  if (!testimonial) return null

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 animate-fadeIn"
      />
      <div className="relative w-full max-w-3xl max-h-[85vh]">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -right-3 -top-3 z-10 rounded-full bg-white p-1.5 text-gray-500 shadow-md hover:text-black hover:bg-gray-100 transition cursor-pointer"
        >
          <X className="size-5" />
        </button>

        <div className="flex max-h-[85vh] flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl animate-fadeIn">
          <div className="flex shrink-0 items-center gap-2 border-b border-gray-200 p-8 pb-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-md font-bold text-white">
              {getInitials(testimonial.name)}
            </div>

            <div>
              <p className="text-md font-semibold text-gray-900">{testimonial.name}</p>
              <p className="text-sm text-gray-500">{testimonial.profession}</p>
            </div>
          </div>

          <div className="modal-scrollbar flex-1 overflow-y-auto p-8 pt-6">
            <p className="text-gray-700 leading-relaxed italic whitespace-pre-line">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
