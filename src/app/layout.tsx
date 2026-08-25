import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/providers/SmoothScroll';
import { SearchProvider } from '@/components/ui/GlobalSearch';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sunbeam School, Sarnath | E-Library & Institutional Knowledge OS',
  description:
    'A premium digital gateway to books, research repositories, curriculum textbooks, AI study tools, and physical library circulation for students, teachers, and staff.',
  keywords: [
    'Sunbeam School Sarnath',
    'E-Library',
    'LibriSphere OS',
    'Digital Library Management System',
    'CBSE Academic',
    'NCERT e-Books',
    'IIT NDLI',
  ],
  authors: [{ name: 'Sunbeam Sarnath & LibriSphere Team' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${plusJakartaSans.variable}`} data-theme="dark">
      <body className="antialiased selection:bg-[#C9A227] selection:text-stone-950 min-h-screen font-sans">
        <SmoothScroll>
          <SearchProvider>
            {children}
          </SearchProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
