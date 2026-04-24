import type { Metadata } from 'next';
import "../globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from "../components/Header";
import Footer from "../components/Footer";
import Background from "@/app/components/Background/Background";
import AppWrapper from "@/app/components/Preloader/AppWrapper";
import ErrorBoundary from "@/app/components/ErrorBoundary";
import { Analytics } from "@vercel/analytics/react"

export const metadata: Metadata = {
  title: {
    default: "Anastasiia Horbachova | Full Stack Developer - Portfolio",
    template: "%s | Anastasiia Horbachova",
  },
  description: "Full Stack Developer with 3+ years building React / TypeScript / Node.js / PostgreSQL web apps. Portfolio featuring e-commerce, fintech, and construction sector projects. Based in Kyiv, Ukraine.",
  keywords: [
    "Anastasiia Horbachova",
    "Full Stack Developer",
    "React Developer",
    "TypeScript",
    "Node.js",
    "Next.js",
    "MedusaJS",
    "PostgreSQL",
    "Portfolio",
    "Kyiv",
    "Ukraine",
    "Frontend Developer",
    "Vue.js",
    "E-commerce",
  ],
  authors: [{ name: "Anastasiia Horbachova", url: "https://anastasiiahorbachova.com" }],
  creator: "Anastasiia Horbachova",
  publisher: "Anastasiia Horbachova",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://anastasiiahorbachova.com",
    siteName: "Anastasiia Horbachova Portfolio",
    title: "Anastasiia Horbachova | Full Stack Developer",
    description: "Full Stack Developer specializing in React, TypeScript, Node.js, and PostgreSQL. 3+ years of experience, 5+ projects delivered end-to-end.",
    images: [
      {
        url: "https://anastasiiahorbachova.com/images/LOGO/anastasiia.png",
        width: 1200,
        height: 630,
        alt: "Anastasiia Horbachova - Full Stack Developer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anastasiia Horbachova | Full Stack Developer",
    description: "Full Stack Developer. Building web apps with React, TypeScript, Node.js, and PostgreSQL.",
    images: ["https://anastasiiahorbachova.com/images/LOGO/anastasiia.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://anastasiiahorbachova.com",
  },
  category: "portfolio",
};

export default function WithBgLayout({ 
    children 
}: { 
    children: React.ReactNode 
}) {
    return (
        <AppWrapper>
            <ErrorBoundary>
                <Background />
                <h3 id="coords"></h3>
                <Header />
                {children}
                <Footer />
                <Analytics />
            </ErrorBoundary>
        </AppWrapper>
    );
}