import Script from 'next/script';

export default function JsonLd() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Anastasiia Horbachova',
      jobTitle: 'Full Stack Developer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ludwigshafen am Rhein',
        addressRegion: 'Rhineland-Palatinate',
        addressCountry: 'DE',
      },
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'National University «Zaporizhzhia Polytechnic»',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Zaporizhzhia Electrotechnical Professional College',
        },
      ],
      sameAs: [
        'https://github.com/Greenfield-Taster',
        'https://www.linkedin.com/in/anastasiia-horbachova/',
        'https://t.me/+380681813776',
      ],
      knowsAbout: [
        'Full Stack Development',
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MedusaJS',
        'PostgreSQL',
        'Docker',
        'Vue.js',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Anastasiia Horbachova Portfolio',
      description: 'Portfolio of Anastasiia Horbachova — Full Stack Developer based in Ludwigshafen am Rhein, Germany.',
      inLanguage: 'en-US',
    },
  ];

  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      strategy="afterInteractive"
    />
  );
}
