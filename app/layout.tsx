import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap', style: ['normal', 'italic'] })

export const metadata: Metadata = {
  title: 'Aurelia — Jewellery to remember',
  description: 'Thoughtful, hand-finished jewellery in recycled gold and responsibly sourced stones. Made slowly in London, to be worn forever.',
  openGraph: { title: 'Aurelia — Jewellery to remember', description: 'Objects of affection, made to last a lifetime.', type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ede7f6', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}><body className="antialiased"><SmoothScrollProvider>{children}</SmoothScrollProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
