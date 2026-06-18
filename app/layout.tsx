import type { Metadata, Viewport } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const siteUrl = 'https://aimodelstudio.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AI MODEL STUDIO — Build Stunning AI-Powered 3D Websites',
    template: '%s · AI MODEL STUDIO',
  },
  description:
    'Build stunning AI-powered 3D websites without coding. The #1 AI website design studio for freelancers, creators, agencies and digital entrepreneurs.',
  keywords: [
    'AI website design',
    '3D websites',
    'no-code web design',
    'AI web agency',
    'premium landing pages',
    'web design course',
  ],
  authors: [{ name: 'AI MODEL STUDIO' }],
  creator: 'AI MODEL STUDIO',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'AI MODEL STUDIO — Build Stunning AI-Powered 3D Websites',
    description:
      'Create premium interactive 3D websites using AI tools. No coding experience required.',
    siteName: 'AI MODEL STUDIO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI MODEL STUDIO — Build Stunning AI-Powered 3D Websites',
    description:
      'Create premium interactive 3D websites using AI tools. No coding experience required.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#050103',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="bg-ink-950 text-white antialiased selection:bg-blood-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
