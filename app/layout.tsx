import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Narendar Home Tuitions | Patancheruvu',
    template: '%s | Narendar Home Tuitions',
  },
  description:
    'Personalized one-to-one home tuition for school students in Patancheruvu. Find a suitable tutor and enquire directly on WhatsApp.',
  icons: {
    icon: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Patanchervu-EFkrXw5NS3B0I7xfANxroimniNX7sp.png',
    apple: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Patanchervu-EFkrXw5NS3B0I7xfANxroimniNX7sp.png',
  },
  openGraph: {
    title: 'Narendar Home Tuitions | Patancheruvu',
    description:
      'Personalized one-to-one home tuition for school students in Patancheruvu. Find a suitable tutor and enquire directly on WhatsApp.',
    siteName: 'Narendar Home Tuitions',
    locale: 'en_IN',
    type: 'website',
    images: [
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Narendar%20Home%20Tuitions%20Patanchervu-EFkrXw5NS3B0I7xfANxroimniNX7sp.png',
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#082b66',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className="bg-background">
      <body className={`${plusJakarta.variable} ${fraunces.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
