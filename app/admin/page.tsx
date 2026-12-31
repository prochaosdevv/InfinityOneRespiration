import type { Metadata } from 'next'
import LandingEditor from '@/components/admin/landing-editor'

export const metadata: Metadata = {
  title: 'Edit landing page',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return <LandingEditor />
}
