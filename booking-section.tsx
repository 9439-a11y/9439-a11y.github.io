import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Playfair_Display, Great_Vibes } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display'
})

const greatVibes = Great_Vibes({ 
  subsets: ["latin"],
  weight: ['400'],
  variable: '--font-cursive'
})

export const metadata: Metadata = {
  title: 'The Golden Soar | Luxury Hotel & Resort',
  description: 'Experience timeless elegance at The Golden Soar. A prestigious luxury hotel offering world-class accommodations, fine dining, and unforgettable experiences.',
  keywords: ['luxury hotel', 'resort', 'fine dining', 'spa', 'accommodation', 'The Golden Soar'],
}

export const viewport: Viewport = {
  themeColor: '#d4af37',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${playfair.variable} ${greatVibes.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
