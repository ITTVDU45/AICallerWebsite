import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: 'KI-Caller – Intelligente Telefonie für Ihr Business',
    template: '%s | KI-Caller'
  },
  description:
    'Automatisierte KI-Telefonie: Leads qualifizieren, Termine vereinbaren und Anrufe skalieren – DSGVO-konform und hoch performant.',
  openGraph: {
    type: 'website',
    title: 'KI-Caller – Intelligente Telefonie für Ihr Business',
    description:
      'Automatisierte KI-Telefonie: Leads qualifizieren, Termine vereinbaren und Anrufe skalieren – DSGVO-konform und hoch performant.',
    url: 'https://example.com',
    images: ['/opengraph-image']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KI-Caller – Intelligente Telefonie für Ihr Business',
    description:
      'Automatisierte KI-Telefonie: Leads qualifizieren, Termine vereinbaren und Anrufe skalieren – DSGVO-konform und hoch performant.',
    images: ['/twitter-image']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}


