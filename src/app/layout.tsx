import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';

import './globals.css';

import { strings } from '@/config/strings';

export const metadata: Metadata = {
  title: { template: `%s | ${strings.productName}`, default: strings.productName },
  // Private application: never indexed.
  robots: { index: false, follow: false },
  icons: { icon: '/brand/icon-192.png', apple: '/brand/icon-192.png' },
};

export const viewport: Viewport = { themeColor: '#16302a', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  preload('/fonts/cairo-latin-wght-normal.woff2', {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  });
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
