import type { Metadata } from 'next'
import LandingPage from '@/components/landing/landing-page'

export const metadata: Metadata = {
  title: 'Infinity One Respiration | CapnoGO® — See Your Breathing Live',
  description:
    'Infinity One Respiration — authorized distributor for CapnoGO® and CapnoLearning® by Better Physiology. Live CO2 breathing measurement, modules, and free teaching videos with Dr. Peter Litchfield. Santa Fe, NM.',
}

export default function Home() {
  return <LandingPage />
}
