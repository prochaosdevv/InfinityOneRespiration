import type { Metadata } from 'next'
import LandingPage from '@/components/landing/landing-page'
import { plainText } from '@/lib/landing-content'
import { getLandingContent } from '@/lib/landing-content-server'

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLandingContent()
  return { title: plainText(content['seo.title']), description: plainText(content['seo.description']) }
}

export default function Home() {
  return <LandingPage />
}
