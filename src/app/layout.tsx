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

const siteUrl =
  site.siteUrl ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

const title = 'Forge10: resume nahi, kaam bolta hai';
const description =
  'Forge10 runs hiring hackathons on real startup problems. Builders compete free, the top 10 go straight to interviews, and startups hire people who have already done the job.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // TEMPORARY: keep search engines out until placeholders are replaced. Remove before launch.
  robots: { index: false, follow: false },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title,
    description,
    siteName: 'Forge10',
    locale: 'en_IN',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Forge10: where talent is forged' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#F4EFE6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jetbrains.variable} ${space.variable}`}
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
