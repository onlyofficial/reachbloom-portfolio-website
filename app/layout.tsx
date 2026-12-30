import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Space_Grotesk } from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-grotesk',
})

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Reachbloom Media — Digital Growth, Search Visibility & Creative That Converts',
    template: '%s | Reachbloom Media',
  },
  description:
    'Reachbloom Media is a full-stack digital media marketing agency for ambitious brands — SEO, GEO, AEO, Meta Ads, Google Ads, video production and social media management under one roof.',
  keywords: [
    'Reachbloom Media',
    'digital media marketing agency',
    'digital marketing agency India',
    'SEO agency',
    'generative engine optimization',
    'GEO',
    'answer engine optimization',
    'AEO',
    'Meta Ads',
    'Google Ads',
    'video production',
    'social media management',
    'Yash Chauhan',
  ],
  authors: [{ name: 'Reachbloom Media' }],
  creator: 'Reachbloom Media',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Reachbloom Media',
    title: 'Reachbloom Media — Be seen. Be chosen. Bloom.',
    description:
      'A full-stack digital media marketing agency turning search visibility, AI answers, paid media and standout content into compounding growth.',
    images: [
      {
        url: '/images/hero-bloom.png',
        width: 864,
        height: 1152,
        alt: 'Reachbloom Media — glossy cobalt bloom sculpture with a coral sphere on a cream backdrop',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reachbloom Media — Be seen. Be chosen. Bloom.',
    description:
      'SEO, GEO, AEO, Meta Ads, Google Ads, video production and social media management under one roof.',
    images: ['/images/hero-bloom.png'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060b18',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} bg-ink`}
    >
      <body className="bg-ink font-sans text-cream antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
