import React from "react"
import type { Metadata } from 'next'
import { Sora, Inter, Caveat } from 'next/font/google'

import './globals.css'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' })

import { getBrandConfig } from '@/lib/content-loader';
import { GoogleAnalytics } from '@/components/analytics/google-analytics';

export async function generateMetadata(): Promise<Metadata> {
  const brand = await getBrandConfig();
  const SITE_URL = 'https://coworkingstay.com';
  const seoDescription =
    'Coworking-first hotels in the Philippines — Puerto Galera, Cavinti Laguna, and La Union. Built for focus with high-speed Wi-Fi and 24/7 power backup.';

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${brand.identity.name} — ${brand.identity.subTag.replace(/\.$/, '')}`,
      template: `%s | ${brand.identity.name}`,
    },
    description: seoDescription,
    keywords: [
      ...brand.identity.targetMarket,
      ...brand.identity.uniqueValueProposition,
      'coworking space Philippines',
      'coworking hotel Philippines',
      'workation Philippines',
      'Puerto Galera coworking',
      'Cavinti Laguna retreat',
      'La Union coworking',
    ],
    authors: [{ name: brand.identity.name, url: SITE_URL }],
    creator: brand.identity.name,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: SITE_URL,
      siteName: brand.identity.name,
      title: `${brand.identity.name} — ${brand.identity.subTag.replace(/\.$/, '')}`,
      description: seoDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${brand.identity.name} — ${brand.identity.subTag.replace(/\.$/, '')}`,
      description: seoDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: SITE_URL,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased bg-white text-foreground">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  )
}
