import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { brand } from '@/data/config'
import './globals.css'

export const metadata: Metadata = {
  title: `${brand.name} | Moroccan Heirloom Caftans`,
  description: `Discover handcrafted Moroccan caftans by ${brand.name} — heirloom pieces woven with the traditions of Fès, Marrakech and Rabat.`,
  applicationName: brand.name,
  openGraph: {
    title: `${brand.name} | A living Moroccan heritage`,
    description: 'Heirloom caftans, made by hand in Morocco.',
    type: 'website',
    images: [{ url: '/images/caftan-hero.png', width: 1200, height: 800, alt: `${brand.name} Moroccan caftan collection` }],
  },
  twitter: { card: 'summary_large_image', title: brand.name, description: 'Heirloom caftans, made by hand in Morocco.' },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ed',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
