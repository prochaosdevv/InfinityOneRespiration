'use client'

import { useEffect, useState, type FormEvent, type MouseEvent } from 'react'
import { ContentProvider } from '@/components/landing/content'
import LandingPage from '@/components/landing/landing-page'
import { BRAND_THEME_CLASS } from '@/components/site-theme'
import { escapeText, listItems, plainText, withItem, type LandingContent, type ListName } from '@/lib/landing-content'
import { checkAccess, isExpired, loadContent, login, LoginNeeded, saveContent, uploadFile } from './admin-api'
import './admin.css'

const TOKEN_KEY = 'distributor_editor_token'
const EXPIRED = 'Your login has expired. Please sign in again.'

/** Texts that can't be clicked on the page itself. */
const SETTINGS: { title: string; fields: [string, string][] }[] = [
  {
    title: 'Contact form',
    fields: [
      ['contact.email', 'Messages are sent to'],
      ['contact.subject', 'Email subject'],
      ['contact.namePlaceholder', 'Name box'],
      ['contact.emailPlaceholder', 'Email box'],
      ['contact.messagePlaceholder', 'Message box'],
      ['contact.sent', 'Shown after sending'],
    ],
  },
  {
    title: 'Breathing exercise',
    fields: [
      ['breath.stop', 'Stop button'],
      ['breath.inhale.phase', 'Breathing in'],
      ['breath.inhale.label', 'Breathing in, instruction'],
      ['breath.hold.phase', 'Letting go'],
      ['breath.hold.label', 'Letting go, instruction'],
      ['breath.exhale.phase', 'Breathing out'],
      ['breath.exhale.label', 'Breathing out, instruction'],
      ['breath.done.phase', 'Finished'],
      ['breath.done.label', 'Finished, message'],
      ['breath.paused.phase', 'Stopped'],
      ['breath.paused.label', 'Stopped, message'],
    ],
  },
  {
    title: 'Sound and image',
    fields: [
      ['sound.on', 'Sound button when on'],
      ['hero.imageAlt', 'Main image description (for screen readers)'],
    ],
  },
  {
    title: 'Search engines',
    fields: [
      ['seo.title', 'Page title'],
      ['seo.description', 'Page description'],
    ],
  },
]

const errorText = (err: unknown) => (err instanceof Error ? err.message : 'Something went wrong. Please try again.')

function LoginForm({ notice, onLogin }: { notice: string; onLogin: (token: string) => void }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      onLogin(await login(String(data.get('email')).trim(), String(data.get('password'))))
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  return (
    <div className={`admin-login ${BRAND_THEME_CLASS}`}>
      <form onSubmit={submit}>
        <h1>Distributor login</h1>
        <p>Sign in with your distributor account to edit the landing page.</p>
        <label>
          Email
          <input type="email" name="email" autoComplete="username" required autoFocus />
        </label>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        <p role="alert" className="admin-error">{error || notice}</p>
        <button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  )
}

export default function LandingEditor() {
  // undefined: not checked yet, null: signed out
  const [token, setToken] = useState<string | null | undefined>(undefined)
  const [saved, setSaved] = useState<LandingContent | null>(null)
  const [draft, setDraft] = useState<LandingContent | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploads, setUploads] = useState(0)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const signIn = (newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken)
    setError('')
    setToken(newToken)
  }

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
  }

  // An expired login asks for the password again but keeps the unsaved edits.
  const showError = (err: unknown) => {
    setError(errorText(err))
    if (err instanceof LoginNeeded) signOut()
  }

  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY)
    if (!stored) return setToken(null)
    if (isExpired(stored)) return showError(new LoginNeeded(EXPIRED))
    checkAccess(stored).then(
      () => setToken(stored),
      (err) => {
        setToken(null)
        showError(err)
      }
    )
  }, [])

  // The login can also run out while the editor is open.
  useEffect(() => {
    if (!token) return
    const timer = setInterval(() => {
      if (isExpired(token)) showError(new LoginNeeded(EXPIRED))
    }, 15000)
    return () => clearInterval(timer)
  }, [token])

  // Signing in or out in one tab does the same in the others.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === TOKEN_KEY || e.key === null) setToken(localStorage.getItem(TOKEN_KEY))
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  // Never fall back to the built-in text here: saving that would wipe the real content.
  const load = () => {
    setError('')
    loadContent().then((content) => {
      setSaved(content)
      setDraft(content)
    }, showError)
  }

  useEffect(() => {
    if (token && !draft) load()
  }, [token])

  const dirty = !!draft && !!saved && Object.keys({ ...saved, ...draft }).some((k) => draft[k] !== saved[k])

  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  if (token === undefined) return <div className={`admin-login ${BRAND_THEME_CLASS}`}>Loading…</div>
  if (!draft) {
    if (!token) return <LoginForm notice={error} onLogin={signIn} />
    return (
      <div className={`admin-login ${BRAND_THEME_CLASS}`}>
        {error ? (
          <div>
            <p role="alert" className="admin-error">{error}</p>
            <button type="button" onClick={load}>Try again</button>
          </div>
        ) : (
          'Loading…'
        )}
      </div>
    )
  }

  const change = (update: (draft: LandingContent) => LandingContent) => {
    setMessage('')
    setDraft((d) => d && update(d))
  }

  const set = (key: string, value: string) => {
    change((d) => ({ ...d, [key]: value }))
  }

  const setList = (list: ListName, reorder: (ids: string[]) => string[]) =>
    change((d) => ({ ...d, [`list.${list}`]: reorder(listItems(d, list)).join(',') }))

  const removeItem = (list: ListName, id: string) => {
    if (window.confirm('Remove this item from the page?')) setList(list, (ids) => ids.filter((x) => x !== id))
  }

  const moveUp = (list: ListName, id: string) =>
    setList(list, (ids) => {
      const i = ids.indexOf(id)
      return i < 1 ? ids : [...ids.slice(0, i - 1), id, ids[i - 1], ...ids.slice(i + 1)]
    })

  const save = async () => {
    if (!token) return
    setSaving(true)
    setError('')
    try {
      await saveContent(token, draft)
      setSaved(draft)
      setMessage('Saved. The landing page is updated.')
    } catch (err) {
      showError(err)
    }
    setSaving(false)
  }

  const undo = () => {
    if (window.confirm('Undo all changes since the last save?')) setDraft(saved)
  }

  const logOut = () => {
    if (dirty && !window.confirm('Log out and lose your unsaved changes?')) return
    signOut()
    setDraft(null)
    setSaved(null)
    setMessage('')
    setError('')
  }

  const upload = async (key: string, file: File, onProgress: (percent: number) => void) => {
    if (!token) return
    setError('')
    setUploads((n) => n + 1)
    try {
      set(key, escapeText(await uploadFile(token, file, onProgress)))
    } catch (err) {
      showError(err)
    }
    setUploads((n) => n - 1)
  }

  // Links on the page are there to be edited, not followed.
  const holdLinks = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) e.preventDefault()
  }

  // mousedown would move the selection out of the text being formatted
  const format = (command: string) => ({
    type: 'button' as const,
    onMouseDown: (e: MouseEvent) => {
      e.preventDefault()
      document.execCommand('styleWithCSS', false, 'false')
      document.execCommand(command)
    },
  })

  return (
    <div className="landing-editor">
      <div onClickCapture={holdLinks}>
        <ContentProvider content={draft} edit={{ set, upload, addItem: (list) => change((d) => withItem(d, list)), removeItem, moveUp }}>
          <LandingPage />
        </ContentProvider>
      </div>

      {settingsOpen && (
        <aside className={`admin-settings ${BRAND_THEME_CLASS}`} aria-label="More texts">
          <h2>More texts</h2>
          <p>These don&apos;t show on the page while you edit.</p>
          {SETTINGS.map((group) => (
            <fieldset key={group.title}>
              <legend>{group.title}</legend>
              {group.fields.map(([key, label]) => (
                <label key={key}>
                  {label}
                  <textarea
                    rows={(draft[key] ?? '').length > 60 ? 3 : 1}
                    value={plainText(draft[key] ?? '')}
                    onChange={(e) => set(key, escapeText(e.target.value.replace(/\n/g, ' ')))}
                  />
                </label>
              ))}
            </fieldset>
          ))}
        </aside>
      )}

      <div className={`admin-bar ${BRAND_THEME_CLASS}`} role="toolbar" aria-label="Editor">
        <button {...format('bold')} title="Bold"><b>B</b></button>
        <button {...format('italic')} title="Italic"><i>I</i></button>
        <button {...format('subscript')} title="Small lowered text, as in CO₂">X<sub>2</sub></button>
        <button type="button" aria-expanded={settingsOpen} onClick={() => setSettingsOpen(!settingsOpen)}>
          More texts
        </button>
        <span role="status" className={error ? 'admin-error' : ''}>
          {error || message || (dirty ? 'You have unsaved changes.' : 'Click any text or image to change it.')}
        </span>
        <a href="/" target="_blank">View page</a>
        <button type="button" onClick={logOut}>Log out</button>
        <button type="button" onClick={undo} disabled={!dirty || saving}>Undo</button>
        <button type="button" className="admin-save" onClick={save} disabled={!dirty || saving || uploads > 0}>
          {uploads > 0 ? 'Uploading…' : saving ? 'Saving…' : 'Save'}
        </button>
      </div>

      {!token && <LoginForm notice={error} onLogin={signIn} />}
    </div>
  )
}
