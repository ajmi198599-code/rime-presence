import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'RIME — Presence you can act on',
  description: 'Operational intelligence connecting leadership to every frontline.',
  icons: {
    icon: 'https://www.google.com/s2/favicons?domain=rime.sa&sz=128',
  },
  openGraph: {
    title: 'RIME — Presence you can act on',
    description: 'Operational intelligence for every frontline.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'RIME — Presence you can act on' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RIME — Presence you can act on',
    description: 'Operational intelligence for every frontline.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
