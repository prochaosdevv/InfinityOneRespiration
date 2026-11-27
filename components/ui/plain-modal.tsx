'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

interface PlainModalProps {
  open: boolean
  onClose: () => void
  header?: React.ReactNode
  footer?: React.ReactNode
  sidebar?: React.ReactNode
  maxWidth?: string
  children: React.ReactNode
}

export function PlainModal({
  open,
  onClose,
  header,
  footer,
  sidebar,
  maxWidth = 'max-w-2xl',
  children,
}: PlainModalProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [sidebarMaxHeight, setSidebarMaxHeight] = useState<number>()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  // Cap the sidebar's height to match how tall the current slide's content
  // actually renders, instead of always filling the whole modal body.
  useLayoutEffect(() => {
    if (!open || !sidebar || !contentRef.current) return
    setSidebarMaxHeight(contentRef.current.scrollHeight)
  }, [open, sidebar, children])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 animate-fadeIn"
      />
      <div className={`relative flex w-full ${maxWidth} max-h-[85vh] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeIn`}>
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-6 py-4">
          <div className="flex-1">{header}</div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 transition"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {sidebar && (
            <div
              className="modal-scrollbar hidden w-85 shrink-0 overflow-y-auto border-r border-gray-200 bg-white p-2 sm:block"
              style={sidebarMaxHeight ? { maxHeight: sidebarMaxHeight } : undefined}
            >
              {sidebar}
            </div>
          )}
          <div ref={contentRef} className="modal-scrollbar flex-1 overflow-y-auto p-6">
            {children}
          </div>
        </div>

        {footer && <div className="shrink-0 border-t border-gray-100 px-6 py-4">{footer}</div>}
      </div>
    </div>
  )
}
