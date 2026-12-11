import './globals.css';

import type { Metadata } from 'next';
import { Figtree, Geist_Mono, Inter } from 'next/font/google';

import { cn } from '@/lib/utils';

const figtreeHeading = Figtree({ subsets: ['latin'], variable: '--font-heading' });
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Next Starter',
  description: 'Generated with next-starter',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn(
        'dark h-full font-sans antialiased',
        geistMono.variable,
        inter.variable,
        figtreeHeading.variable,
      )}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
