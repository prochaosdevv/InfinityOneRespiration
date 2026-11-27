import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PagerFooterProps {
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
}

export function PagerFooter({ index, total, onPrev, onNext }: PagerFooterProps) {
  const atStart = index === 0
  const atEnd = index === total - 1

  return (
    <div className="flex items-center justify-between">
      <button
        onClick={onPrev}
        disabled={atStart}
        className={`flex cursor-pointer items-center gap-1 text-sm font-medium transition ${
          atStart ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:text-black'
        }`}
      >
        <ChevronLeft className="size-4" />
        Previous
      </button>
      <span className="text-sm text-gray-500">
        {index + 1} / {total}
      </span>
      <button
        onClick={onNext}
        disabled={atEnd}
        className={`flex cursor-pointer items-center gap-1 text-sm font-medium transition ${
          atEnd ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:text-black'
        }`}
      >
        Next
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}
