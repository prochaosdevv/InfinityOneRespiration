import { API_URL, CONTENT_API_URL, SITE_ID } from '@/config'
import { changedOnly, withDefaults, type LandingContent } from '@/lib/landing-content'

/** The login is missing, has expired, or doesn't own this site. */
export class LoginNeeded extends Error {}

async function call(url: string, token?: string, init: RequestInit = {}) {
  let res: Response
  try {
    res = await fetch(url, {
      cache: 'no-store',
      ...init,
      headers: { ...init.headers, ...(token && { 'x-access-token': token }) },
    })
  } catch {
    throw new Error('The server could not be reached. Please try again.')
  }
  const body = await res.json().catch(() => ({}))
  if (res.ok) return body
  const message = body.message || 'Something went wrong. Please try again.'
  throw token && (res.status === 401 || res.status === 403) ? new LoginNeeded(message) : new Error(message)
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

/** Signs in with the distributor's own account and checks that it owns this site. */
export async function login(email: string, password: string): Promise<string> {
  const { accessToken } = await call(`${API_URL}/distributor/new/login`, undefined, json('POST', { email, password }))
  await checkAccess(accessToken)
  return accessToken
}

/** True once the login has passed the expiry time written in its token (24 hours after signing in). */
export function isExpired(token: string): boolean {
  try {
    const { exp } = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return !(exp * 1000 > Date.now())
  } catch {
    return true
  }
}

export const checkAccess = (token: string) => call(`${API_URL}/site-access/${SITE_ID}`, token)

export const loadContent = async () => withDefaults((await call(`${CONTENT_API_URL}/site-content/${SITE_ID}/landing`)).data)

export const saveContent = (token: string, content: LandingContent) =>
  call(`${CONTENT_API_URL}/site-content/${SITE_ID}/landing`, token, json('PUT', { content: changedOnly(content) }))

/** Scales a photo down to web size, so large camera files upload quickly and the page stays fast. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('This image could not be read. Please choose a JPG, PNG or WebP image.')
  })
  const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(bitmap.width * scale))
  canvas.height = Math.max(1, Math.round(bitmap.height * scale))
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  // Browsers that can't write WebP return PNG here, which the API also accepts.
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/webp', 0.85))
  if (!blob) throw new Error('This image could not be read. Please choose another one.')
  return blob
}

/** Uploads an image or video and returns its address. */
export async function uploadFile(token: string, file: File, onProgress: (percent: number) => void): Promise<string> {
  if (!/^(image|video)\//.test(file.type)) throw new Error('Please choose an image or a video.')
  const form = new FormData()
  form.append('file', file.type.startsWith('image/') ? await shrink(file) : file, 'upload')

  // fetch can't report upload progress, which matters for large videos
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${CONTENT_API_URL}/site-files/${SITE_ID}`)
    xhr.setRequestHeader('x-access-token', token)
    xhr.responseType = 'json'
    xhr.upload.onprogress = (e) => onProgress(Math.round((e.loaded / e.total) * 100))
    xhr.onerror = () => reject(new Error('The upload was interrupted. The file may be too large for the server.'))
    xhr.onload = () => {
      if (xhr.status === 200) return resolve(xhr.response.url)
      const message = xhr.response?.message || 'The file could not be uploaded. Please try again.'
      reject(xhr.status === 401 || xhr.status === 403 ? new LoginNeeded(message) : new Error(message))
    }
    xhr.send(form)
  })
}
