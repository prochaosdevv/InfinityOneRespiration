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

/** YouTube and Vimeo pages can't play in a <video>, so they get their own player. */
function embedUrl(url: string) {
  const youtube = url.match(/^https?:\/\/(?:(?:www|m)\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`
  const vimeo = url.match(/^https?:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d+)/)
  return vimeo && `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`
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
  const embed = embedUrl(video.url)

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
          {embed ? (
            <iframe
              src={embed}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
            <video
              key={video.url}
              src={video.url}
              controls
              autoPlay
              className="h-full w-full object-contain"
            />
          )}
        </div>
        <p className="mt-3 text-center text-sm font-medium text-white">{video.title}</p>
      </div>
    </div>
  )
}
