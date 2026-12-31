import { cache } from 'react'
import { connection } from 'next/server'
import { CONTENT_API_URL, SITE_ID } from '@/config'
import { withDefaults } from './landing-content'

/** This site's landing page content. Falls back to the built-in text if the API is unreachable. */
export const getLandingContent = cache(async () => {
  await connection() // read on every request, so a save shows straight away
  try {
    const res = await fetch(`${CONTENT_API_URL}/site-content/${SITE_ID}/landing`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return withDefaults((await res.json()).data)
  } catch (err) {
    console.error('Landing page content could not be loaded, using the built-in text:', err)
    return withDefaults(null)
  }
})
