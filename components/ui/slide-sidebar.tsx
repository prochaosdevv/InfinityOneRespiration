'use client'

interface SlideSidebarItem {
  id: string
  label: string
  Component: () => React.ReactElement
}

interface SlideSidebarProps {
  items: SlideSidebarItem[]
  activeIndex: number
  onSelect: (index: number) => void
  titleOnly?: boolean
  maxHeightClass?: string
}

export function SlideSidebar({
  items,
  activeIndex,
  onSelect,
  titleOnly = false,
  maxHeightClass = '',
}: SlideSidebarProps) {
  if (titleOnly) {
    return (
      <div className={`modal-scrollbar flex flex-col gap-2 overflow-y-auto ${maxHeightClass}`}>
        {items.map((item, i) => {
          const active = i === activeIndex
          return (
            <button
              key={item.id}
              onClick={() => onSelect(i)}
              aria-label={item.label}
              aria-current={active}
              className="flex items-center gap-2 cursor-pointer mr-1"
            >
              {/* <span className={`w-4 shrink-0 text-right text-xs ${active ? 'font-semibold text-black' : 'text-gray-400'}`}>
                {i + 1}
              </span> */}
              <div
                className={`flex-1 rounded-md border-2 bg-white p-3 text-left text-sm font-medium transition ${
                  active ? 'border-black text-black' : 'border-gray-200 text-gray-700 hover:border-black'
                }`}
                title={item.label}
              >
                {item.label}
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => {
        const Slide = item.Component
        const active = i === activeIndex

        return (
          <button
            key={item.id}
            onClick={() => onSelect(i)}
            aria-label={item.label}
            aria-current={active}
            className="flex items-center gap-2 cursor-pointer"
          >
            <span className={`w-4 shrink-0 text-right text-xs ${active ? 'font-semibold text-black' : 'text-gray-400'}`}>
              {i + 1}
            </span>
            <div
              className={`relative aspect-video flex-1 overflow-hidden rounded-md border-2 bg-white p-3 transition ${
                active ? 'border-black' : 'border-gray-200 hover:border-black'
              }`}
            >
              <div className="pointer-events-none absolute inset-0 select-none overflow-hidden text-left">
                <div style={{ zoom: 0.4, width: '100%' }}>
                  <Slide />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white to-transparent" />
            </div>
          </button>
        )
      })}
    </div>
  )
}
