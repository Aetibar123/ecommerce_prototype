import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CartProvider } from '@/lib/cart-context'
import { ToastProvider } from '@/lib/toast-context'
import { ToastContainer } from '@/components/Toast'

export const metadata: Metadata = {
  title: 'Premium Collections – Discover Curated Luxury',
  description: 'Explore our handpicked collection of premium, luxury products. Premium quality, timeless design, and exceptional customer experience.',
  generator: 'v0.app',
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
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-background">
      <body className="antialiased bg-background text-foreground">
        <CartProvider>
          <ToastProvider>
            {children}
            <ToastContainer />
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  )
}
