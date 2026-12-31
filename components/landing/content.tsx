'use client'

import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { escapeText, listItems, plainText, unescapeText, type LandingContent, type ListName } from '@/lib/landing-content'

interface ContentContextValue {
  content: LandingContent
  /** Present only in the admin editor. */
  edit?: {
    set: (key: string, value: string) => void
    /** Uploads the file and stores its address under the key. */
    upload: (key: string, file: File, onProgress: (percent: number) => void) => Promise<void>
    addItem: (list: ListName) => void
    removeItem: (list: ListName, id: string) => void
    moveUp: (list: ListName, id: string) => void
  }
}

const ContentContext = createContext<ContentContextValue | null>(null)

export const ContentProvider = ({ content, edit, children }: ContentContextValue & { children: ReactNode }) => (
  <ContentContext.Provider value={{ content, edit }}>{children}</ContentContext.Provider>
)

export function useContent() {
  const context = useContext(ContentContext)
  if (!context) throw new Error('useContent must be used inside ContentProvider')
  return {
    ...context,
    plain: (key: string) => plainText(context.content[key] ?? ''),
    items: (list: ListName) => listItems(context.content, list),
  }
}

const TAGS = { b: 'strong', i: 'em', sub: 'sub' } as const

/** Turns stored text into elements. Only the known tags count; anything else shows as text. */
function renderText(value: string): ReactNode {
  const root: { tag: string; children: ReactNode[] } = { tag: '', children: [] }
  const stack = [root]
  const close = () => {
    const { tag, children } = stack.pop()!
    const Tag = TAGS[tag as keyof typeof TAGS]
    const parent = stack[stack.length - 1].children
    parent.push(<Tag key={parent.length}>{children}</Tag>)
  }
  for (const part of value.split(/(<\/?(?:b|i|sub)>|<br>)/)) {
    const top = stack[stack.length - 1]
    if (!part) continue
    if (part === '<br>') top.children.push(<br key={top.children.length} />)
    else if (/^<(b|i|sub)>$/.test(part)) stack.push({ tag: part.slice(1, -1), children: [] })
    else if (/^<\/(b|i|sub)>$/.test(part)) {
      if (top.tag === part.slice(2, -1)) close()
    } else top.children.push(<Fragment key={top.children.length}>{unescapeText(part)}</Fragment>)
  }
  while (stack.length > 1) close()
  return root.children
}

/** The reverse of renderText: reads an edited element back into stored text. */
function readText(element: Node): string {
  const walk = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return escapeText(node.nodeValue ?? '').replace(/\n/g, '<br>')
    if (!(node instanceof HTMLElement)) return ''
    const inner = [...node.childNodes].map(walk).join('')
    switch (node.tagName) {
      case 'BR':
        return '<br>'
      case 'B':
      case 'STRONG':
        return inner && `<b>${inner}</b>`
      case 'I':
      case 'EM':
        return inner && `<i>${inner}</i>`
      case 'SUB':
        return inner && `<sub>${inner}</sub>`
      case 'DIV':
      case 'P':
        return `<br>${inner}`
      default:
        return inner
    }
  }
  // Browsers leave a line break behind in an emptied field.
  return [...element.childNodes].map(walk).join('').replace(/(<br>)+$/, '')
}

function EditableText({ name }: { name: string }) {
  const { content, edit } = useContent()
  const value = content[name] ?? ''
  // The browser owns the text while it is being typed; React only redraws it
  // when the value changes from elsewhere (undo, or the same text shown twice).
  const typed = useRef(value)
  const [shown, setShown] = useState({ value, version: 0 })

  useEffect(() => {
    if (value === typed.current) return
    typed.current = value
    setShown((s) => ({ value, version: s.version + 1 }))
  }, [value])

  return (
    <data
      key={shown.version}
      className="io-edit"
      data-key={name}
      contentEditable
      suppressContentEditableWarning
      spellCheck
      onInput={(e) => {
        typed.current = readText(e.currentTarget)
        edit!.set(name, typed.current)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          document.execCommand('insertLineBreak')
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') e.preventDefault()
      }}
      onPaste={(e) => {
        e.preventDefault()
        document.execCommand('insertText', false, e.clipboardData.getData('text/plain'))
      }}
      onDrop={(e) => e.preventDefault()}
    >
      {renderText(shown.value)}
    </data>
  )
}

/** A piece of landing page text; click-to-edit inside the admin editor. */
export function T({ k }: { k: string }) {
  const { content, edit } = useContent()
  return edit ? <EditableText key={k} name={k} /> : <>{renderText(content[k] ?? '')}</>
}

/** A button that, in the editor, only holds its text: a real one would swallow the space key. */
export function ActionButton({
  activeInEditor,
  onClick,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { activeInEditor?: boolean }) {
  const { edit } = useContent()
  if (!edit) return <button type={type} onClick={onClick} {...props} />
  return (
    <div
      {...(props as HTMLAttributes<HTMLDivElement>)}
      onClick={activeInEditor ? (onClick as unknown as HTMLAttributes<HTMLDivElement>['onClick']) : undefined}
    />
  )
}

/** A file picker that looks like a button. Editor only. */
export function UploadButton({
  k,
  accept,
  label,
  className = 'io-tool',
}: {
  k: string
  accept: string
  label: string
  className?: string
}) {
  const { edit } = useContent()
  const [progress, setProgress] = useState<number | null>(null)
  if (!edit) return null

  return (
    <label className={className}>
      {progress === null ? label : progress < 100 ? `Uploading ${progress}%` : 'Storing…'}
      <input
        type="file"
        accept={accept}
        disabled={progress !== null}
        onChange={async (e) => {
          const input = e.currentTarget
          const file = input.files?.[0]
          if (!file) return
          setProgress(0)
          await edit.upload(k, file, setProgress)
          setProgress(null)
          input.value = ''
        }}
      />
    </label>
  )
}

const IMAGE_TYPES = 'image/jpeg,image/png,image/webp'

export function ContentImage({ k, alt, priority }: { k: string; alt: string; priority?: boolean }) {
  const { plain } = useContent()
  return (
    <>
      <img src={plain(k)} alt={alt} {...(priority ? { fetchPriority: 'high' } : { loading: 'lazy' })} />
      <UploadButton k={k} accept={IMAGE_TYPES} label="Change image" className="io-tool io-tool-over" />
    </>
  )
}

/** An image an item may or may not have; visitors see nothing until one is added. */
export function OptionalImage({ k }: { k: string }) {
  const { plain, edit } = useContent()
  const src = plain(k)
  return (
    <>
      {src && <img className="item-img" src={src} alt="" loading="lazy" />}
      {edit && (
        <div className="io-tools-row">
          <UploadButton k={k} accept={IMAGE_TYPES} label={src ? 'Change image' : '+ Add image'} />
          {src && <button type="button" className="io-tool" onClick={() => edit.set(k, '')}>Remove image</button>}
        </div>
      )}
    </>
  )
}

/** Move and remove buttons in the corner of a list item. Editor only. */
export function ItemTools({ list, id }: { list: ListName; id: string }) {
  const { edit, items } = useContent()
  if (!edit) return null
  return (
    <div className="io-item-tools">
      {items(list)[0] !== id && (
        <button type="button" title="Move earlier" aria-label="Move earlier" onClick={() => edit.moveUp(list, id)}>←</button>
      )}
      <button type="button" title="Remove" aria-label="Remove" onClick={() => edit.removeItem(list, id)}>✕</button>
    </div>
  )
}

export function AddItem({ list, label }: { list: ListName; label: string }) {
  const { edit } = useContent()
  if (!edit) return null
  return <button type="button" className="io-add" onClick={() => edit.addItem(list)}>+ {label}</button>
}
