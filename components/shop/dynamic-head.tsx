'use client'

import { useEffect } from 'react'
import { useCart } from '@/context/cart-context'

export default function DynamicHead() {
  const { distributorDetail } = useCart()

  useEffect(() => {
    if (!distributorDetail) return

    if (distributorDetail.meta_title) {
      document.title = distributorDetail.meta_title
    }

    const descTag = document.querySelector('meta[name="description"]')
    if (descTag && distributorDetail.meta_desc) {
      descTag.setAttribute('content', distributorDetail.meta_desc)
    }

    if (distributorDetail.meta_favicon) {
      const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
      if (favicon) {
        favicon.href = distributorDetail.meta_favicon
      } else {
        const link = document.createElement('link')
        link.rel = 'icon'
        link.href = distributorDetail.meta_favicon
        document.head.appendChild(link)
      }
    }
  }, [distributorDetail])

  return null
}
