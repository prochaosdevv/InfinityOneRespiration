import { ProductsPricingContent, SubscriptionContent } from '@/components/capnogo-content-blocks'
import type { Language } from '@/context/language-context'
import { getContentBlocks } from '@/data/translations/capnogo-content-blocks'

export interface ProductSlide {
  id: string
  label: string
  Component: () => React.ReactElement
}

function withPadding(Component: () => React.ReactElement): () => React.ReactElement {
  return function Padded() {
    return (
      <div className="p-4 sm:p-6">
        <Component />
      </div>
    )
  }
}

export function getProductsSlides(language: Language): ProductSlide[] {
  const blocks = getContentBlocks(language)
  const rawSlides: ProductSlide[] = [
    { id: 'products', label: blocks['products-label'], Component: ProductsPricingContent },
    {
      id: 'annual-subscriptions',
      label: blocks['annual-subscriptions-label'],
      Component: SubscriptionContent,
    },
  ]

  return rawSlides.map((s) => ({
    ...s,
    Component: withPadding(s.Component),
  }))
}

// English-only convenience export retained for any non-language-aware callers.
export const productsSlides: ProductSlide[] = getProductsSlides('en')
