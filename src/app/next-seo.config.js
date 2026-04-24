// This file contains the default SEO configuration for next-seo
// The DefaultSeo component will use these settings as a base

export default {
  titleTemplate: '%s | Anastasiia Horbachova',
  defaultTitle: 'Anastasiia Horbachova - Full Stack Developer',
  description: 'Personal portfolio of Anastasiia Horbachova — Full Stack Developer specializing in React, TypeScript, Node.js, and PostgreSQL. Based in Kyiv, Ukraine.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://anastasiiahorbachova.com',
    siteName: 'Anastasiia Horbachova',
    images: [
      {
        url: 'https://anastasiiahorbachova.com/api/og',
        width: 1200,
        height: 630,
        alt: 'Anastasiia Horbachova',
      },
    ],
  },
  twitter: {
    cardType: 'summary_large_image',
  },
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
  ],
};
