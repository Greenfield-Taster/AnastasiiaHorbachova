import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import JsonLd from './components/JsonLd';

export const metadata: Metadata = {
  title: 'Anastasiia Horbachova — Full Stack Developer',
  description: 'Portfolio of Anastasiia Horbachova — Full Stack Developer based in Ludwigshafen am Rhein, Germany. React, TypeScript, Node.js, PostgreSQL. Building e-commerce, fintech, and corporate web apps.',
  keywords: [
    'Anastasiia Horbachova',
    'Full Stack Developer',
    'React',
    'TypeScript',
    'Node.js',
    'Next.js',
    'Portfolio',
    'Germany',
    'Ludwigshafen',
  ],
  authors: [{ name: 'Anastasiia Horbachova' }],
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Anastasiia Horbachova',
    title: 'Anastasiia Horbachova — Full Stack Developer',
    description: 'Full Stack Developer based in Ludwigshafen am Rhein, Germany. React, TypeScript, Node.js, PostgreSQL.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anastasiia Horbachova — Full Stack Developer',
    description: 'Full Stack Developer based in Ludwigshafen am Rhein, Germany. React, TypeScript, Node.js, PostgreSQL.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Anastasiia Horbachova" />
        <meta name="theme-color" content="#0F0F0F" />
        <meta name="msapplication-TileColor" content="#0F0F0F" />
        <meta name="format-detection" content="telephone=no, email=no, address=no" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Raleway+Dots&family=Inter:wght@400;500;600;700&display=swap" />
      </head>
      <body>
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
