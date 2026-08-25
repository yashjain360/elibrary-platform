import type { Metadata, Viewport } from 'next';
import './globals.css';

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
    <html lang="en" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Cormorant+Garamond:ital,wght@1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
