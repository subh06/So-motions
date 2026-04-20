import type { Metadata } from 'next'
import { Barlow_Condensed, Space_Mono } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Souvik — Motion Designer & VFX Artist',
  description:
    'Cinematic motion design, VFX compositing, and post-production. Based in Kolkata. Available for freelance.',
  keywords: ['motion design', 'VFX', 'compositing', 'After Effects', 'DaVinci Resolve', 'Kolkata'],
  openGraph: {
    title: 'Souvik — Motion Designer & VFX Artist',
    description: 'Cinematic motion design, VFX compositing, and post-production.',
    type: 'website',
    url: 'https://so-motions.com',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
