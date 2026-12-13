import type { Metadata } from 'next';
import '../globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Background from '@/app/components/Background/Background';
import AppWrapper from '@/app/components/Preloader/AppWrapper';
import ErrorBoundary from '@/app/components/ErrorBoundary';

export const metadata: Metadata = {
  title: {
    default: 'Anastasiia Horbachova — Full Stack Developer',
    template: '%s | Anastasiia Horbachova',
  },
  description: 'Full Stack Developer based in Ludwigshafen am Rhein, Germany. 3+ years building React / TypeScript / Node.js / PostgreSQL web apps. E-commerce, fintech, and corporate projects.',
  openGraph: {
    type: 'profile',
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'portfolio',
};

export default function WithBgLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppWrapper>
      <ErrorBoundary>
        <Background />
        <h3 id="coords"></h3>
        <Header />
        {children}
        <Footer />
      </ErrorBoundary>
    </AppWrapper>
  );
}
