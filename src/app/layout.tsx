import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import JsonLd from './components/JsonLd';

// Inter and Raleway Dots loaded via Google Fonts CDN in <head>; globals.css references them by literal family name.

export const metadata: Metadata = {
    title: "Anastasiia Horbachova - Full Stack Developer",
    description: "Personal portfolio of Anastasiia Horbachova — Full Stack Developer specializing in React, TypeScript, Node.js, and PostgreSQL. Based in Kyiv, Ukraine.",
    keywords: ["Anastasiia Horbachova", "full-stack developer", "React developer", "TypeScript", "Node.js", "portfolio", "Kyiv"],
    authors: [{ name: "Anastasiia Horbachova" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://anastasiiahorbachova.com",
        title: "Anastasiia Horbachova - Hello World!",
        description: "Personal portfolio of Anastasiia Horbachova — Full Stack Developer.",
        siteName: "Anastasiia Horbachova",
    },
    twitter: {
        card: "summary_large_image",
        title: "Anastasiia Horbachova - Hello World!",
        description: "Personal portfolio of Anastasiia Horbachova — Full Stack Developer.",
    },
    icons: {
        icon: '/favicon.ico',
    },
    metadataBase: new URL("https://anastasiiahorbachova.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
    return (
      <html lang="en" suppressHydrationWarning>
        <head>
          {/* Mobile-First Meta Tags */}
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
          <meta name="apple-mobile-web-app-title" content="Anastasiia Horbachova" />

          {/* Theme Color for Mobile Browsers */}
          <meta name="theme-color" content="#0F0F0F" />
          <meta name="msapplication-TileColor" content="#0F0F0F" />
          <meta name="msapplication-navbutton-color" content="#0F0F0F" />

          {/* Format Detection - Prevent automatic linking */}
          <meta name="format-detection" content="telephone=no, email=no, address=no" />

          {/* Apple Touch Icons for iOS Home Screen */}
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
          <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
          <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />

          {/* Resource hints for performance optimization */}
          <link rel="preconnect" href="https://cdn.jsdelivr.net" />
          <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />

          {/* DNS prefetch for external domains to speed up connections */}
          <link rel="dns-prefetch" href="https://www.linkedin.com" />
          <link rel="dns-prefetch" href="https://github.com" />
          <link rel="dns-prefetch" href="https://t.me" />
          <link rel="dns-prefetch" href="https://www.npmjs.com" />

          {/* Icon stylesheet - load asynchronously for better performance */}
          <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css"
          />

          {/* Google Fonts — Raleway Dots for logo, Inter for body */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Raleway+Dots&family=Inter:wght@400;500;600;700&display=swap"
          />

          {/* FontAwesome removed - using Iconoir icons instead */}
          <link rel="canonical" href="https://anastasiiahorbachova.com" />
          <meta name="google-site-verification" content="your-verification-code" />

          {/* Performance optimizations */}
          <meta httpEquiv="x-dns-prefetch-control" content="on" />
        </head>
        <body>
          {children}
          <SpeedInsights />
          <JsonLd />
        </body>
      </html>
    );
  }