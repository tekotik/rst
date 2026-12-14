import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/site';
import { DEFAULT_ROBOTS, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: '%s',
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: '/' },
  robots: DEFAULT_ROBOTS,
  formatDetection: { telephone: true, email: false, address: false },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/`,
    siteName: `${SITE.name} - ${SITE.tagline}`,
    title: SITE.title,
    description: SITE.description,
    locale: 'ru_RU',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }],
    apple: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F6F6F4',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="h-full">
      <body className="min-h-dvh bg-paper text-ink font-sans antialiased selection:bg-accent/15 selection:text-accent-dark">
        {/* Предзагрузка файлов шрифта: текст главной отрисуется без повторной перерисовки, это влияет на LCP. */}
        <link rel="preload" href="/fonts/manrope-cyrillic-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-cyrillic-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <a href="#soderzhimoe" className="skip-link">
          Перейти к содержимому
        </a>
        <SiteHeader />
        <main id="soderzhimoe" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
