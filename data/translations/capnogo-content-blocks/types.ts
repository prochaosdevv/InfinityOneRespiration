import type { ReactNode } from 'react'

// Labels rendered by SystemDetail's fixed chrome (the "Price:" / "Includes:"
// captions around the language-agnostic `system` prop data).
export interface SystemDetailLabels {
  price: string
  includes: string
}

// One entry per translatable content block in components/capnogo-content-blocks.tsx,
// keyed by the same stable ids used to wire slides in components/capnogo-slides.tsx
// and components/products-slides.tsx. Each `ReactNode` entry is the *entire* JSX
// returned by that block's component (mirroring data/slides.tsx's SlideData.body
// pattern) so translations can keep markup structurally identical to English and
// only change text nodes.
export interface ContentBlocksData {
  'the-capnogo': ReactNode
  applications: ReactNode
  'capnosystems-overview': ReactNode
  headset: ReactNode
  sensor: ReactNode
  software: ReactNode
  database: ReactNode
  'system-options': ReactNode
  'advanced-or-professional': ReactNode
  instruments: ReactNode
  products: ReactNode
  'annual-subscriptions': ReactNode
  'system-detail': SystemDetailLabels
  'products-label': string
  'annual-subscriptions-label': string
}
