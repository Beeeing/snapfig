import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SnapFig - AIでオリジナル3Dフィギュア作成サービス | 写真1枚から世界に一つのフィギュアを',
  description: '写真1枚からAI技術であなただけのオリジナル3Dフィギュアを作成。大切な思い出を手に取れる形に。高品質な3Dプリント技術で、ペット、家族、友人のフィギュアを作成。日本全国配送対応。',
  keywords: ['3Dフィギュア', 'AI', 'フィギュア作成', 'オリジナルフィギュア', '写真', '3Dプリント', 'ペットフィギュア', '記念品', 'プレゼント'],
  authors: [{ name: 'SnapFig' }],
  creator: 'SnapFig',
  publisher: 'SnapFig',
  applicationName: 'SnapFig',
  generator: 'Next.js',
  category: 'Technology',
  classification: '3D Figurine Creation Service',
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'SnapFig - AIでオリジナル3Dフィギュア作成サービス',
    description: '写真1枚からAI技術であなただけのオリジナル3Dフィギュアを作成。大切な思い出を手に取れる形に。',
    url: 'https://snapfig.jp',
    siteName: 'SnapFig',
    locale: 'ja_JP',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SnapFig - AIでオリジナル3Dフィギュア作成',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SnapFig - AIでオリジナル3Dフィギュア作成',
    description: '写真1枚からAI技術であなただけのオリジナル3Dフィギュアを作成',
    creator: '@snapfig_jp',
    images: ['/twitter-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'manifest', url: '/site.webmanifest' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://snapfig.jp',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <meta name="theme-color" content="#50B4A7" />
        <meta name="msapplication-TileColor" content="#50B4A7" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "SnapFig",
              "description": "写真1枚からAI技術であなただけのオリジナル3Dフィギュアを作成するサービス",
              "url": "https://snapfig.jp",
              "logo": "https://snapfig.jp/snapfig-logo.png",
              "image": "https://snapfig.jp/og-image.png",
              "telephone": "",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "JP",
                "addressLocality": "日本"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 35.6762,
                "longitude": 139.6503
              },
              "sameAs": [
                "https://twitter.com/snapfig_jp",
                "https://www.tiktok.com/@snapfig"
              ],
              "serviceType": "3Dフィギュア作成サービス",
              "areaServed": "JP",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "SnapFig サービス",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "AI 3Dフィギュア作成",
                      "description": "写真からAI技術でオリジナル3Dフィギュアを作成"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
