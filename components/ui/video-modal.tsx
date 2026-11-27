'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'

interface ActiveVideo {
  title: string
  url: string
}

interface VideoModalProps {
  video: ActiveVideo | null
  onClose: () => void
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [video, onClose])

  if (!video) return null

  return (
    <div className="fixed inset-0 z-110 flex items-center justify-center p-4">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 animate-fadeIn"
      />
      <div className="relative w-full max-w-6xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -right-3 -top-3 z-10 rounded-full bg-white p-1.5 text-gray-500 shadow-md hover:text-black hover:bg-gray-100 transition cursor-pointer"
        >
          <X className="size-5" />
        </button>

        <div className="flex h-[85vh] items-center justify-center overflow-hidden rounded-2xl bg-black shadow-2xl animate-fadeIn">
          <video
            key={video.url}
            src={video.url}
            controls
            autoPlay
            className="h-full w-full object-contain"
          />
        </div>
        <p className="mt-3 text-center text-sm font-medium text-white">{video.title}</p>
      </div>
    </div>
  )
}
