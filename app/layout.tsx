import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CartProvider } from '@/context/cart-context'
import { LanguageProvider } from '@/context/language-context'
import { ContentProvider } from '@/components/landing/content'
import { getLandingContent } from '@/lib/landing-content-server'
import DynamicHead from '@/components/shop/dynamic-head'

export const metadata: Metadata = {
  title: 'CapnoGO™ | Better Physiology Ltd. - Master Your Breathing',
  description: 'CapnoGO: The ultimate breathing trainer for learning breathing habits, optimizing respiration, and enhancing performance. Real-time CO₂ biofeedback.',
  generator: 'next.js',
   icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      }
    ],
  
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'rgb(77,0,77)' },
    { media: '(prefers-color-scheme: dark)', color: 'rgb(77,0,77)' },
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth light">
      <body className="antialiased bg-white text-gray-900">
        <LanguageProvider>
          <CartProvider>
            <DynamicHead />
            <ContentProvider content={await getLandingContent()}>{children}</ContentProvider>
          </CartProvider>
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
