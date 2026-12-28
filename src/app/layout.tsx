import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { site } from '@/content';
import { MotionProvider } from '@/components/MotionProvider';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  // Variable font (full wght range) with the optical-size axis: headings and body/UI text.
  // font-optical-sizing: auto (globals.css) picks the text cut at small sizes.
  axes: ['opsz'],
  variable: '--font-bricolage',
  display: 'swap',
});
const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});
const space = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  variable: '--font-space',
  display: 'swap',
});

// Set in src/content.ts. The localhost fallback only applies if siteUrl is left empty.
const siteUrl = site.siteUrl || 'http://localhost:3000';
const { title, description } = site.meta;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'Forge10',
  keywords: ['AI work-trials', 'hiring', 'Indian startups', 'freshers', 'interns', 'skills-based hiring', 'AI interview', 'Forge10'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description,
    siteName: 'Forge10',
    locale: 'en_IN',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Forge10: hire on real work, not resumes. AI work-trials for Indian startups.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Forge10',
  url: siteUrl,
  email: site.contactEmail,
  logo: `${siteUrl}/apple-touch-icon.png`,
  sameAs: [site.links.linkedin],
  description,
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      style={{ colorScheme: 'dark' }}
      className={`${bricolage.variable} ${jetbrains.variable} ${space.variable}`}
    >
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
