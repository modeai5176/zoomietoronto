import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Outfit } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import LenisScroll from '@/components/LenisScroll'
import { PageLoadProvider } from '@/components/PageLoadProvider'
import { CartProvider } from '@/components/shopify/CartProvider'
import './globals.css'

const playfairDisplay = Playfair_Display({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif'
});

const outfit = Outfit({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: 'ZOOMIE TORONTO - Premium Luxury Fashion',
  description: 'Elevated contemporary fashion. Luxury streetwear and essentials crafted for modern living.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.png',
        type: 'image/png',
      },
    ],
    apple: '/icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
  themeColor: '#f6f5f3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <CartProvider>
          <PageLoadProvider>
            <LenisScroll />
            {children}
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </PageLoadProvider>
        </CartProvider>
      </body>
    </html>
  )
}
