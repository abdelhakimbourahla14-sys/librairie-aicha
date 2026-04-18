import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from '@/context/cart-context'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'Librairie Aïcha | Livres & Culture Arabe à Paris',
  description: 'Librairie spécialisée en littérature arabe et maghrébine au cœur de Paris. Découvrez notre sélection de livres, poésie, histoire et littérature jeunesse. Un pont culturel entre Paris et Alger.',
  keywords: ['librairie arabe', 'livres arabes paris', 'littérature maghrébine', 'culture arabe', 'librairie paris 13'],
  authors: [{ name: 'Librairie Aïcha' }],
  openGraph: {
    title: 'Librairie Aïcha | Livres & Culture Arabe à Paris',
    description: 'Votre librairie spécialisée en littérature arabe et maghrébine au cœur de Paris.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export const viewport: Viewport = {
  themeColor: '#C4704B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`} suppressHydrationWarning>
        <CartProvider>
          {children}
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
