import { redirect } from 'next/navigation'

// The landing page lives at the site root; keep old /home links working.
export default function Home() {
  redirect('/')
}
