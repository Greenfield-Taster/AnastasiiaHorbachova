import Script from 'next/script';

export default function JsonLd() {
  const structuredData = [
    // Person Schema with work history and education
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Anastasiia Horbachova',
      url: 'https://anastasiiahorbachova.com',
      jobTitle: 'Full Stack Developer',
      image: 'https://anastasiiahorbachova.com/images/LOGO/anastasiia.png',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kyiv',
        addressCountry: 'UA',
      },
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'National University «Zaporizhzhia Polytechnic»',
          url: 'https://zp.edu.ua/',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Zaporizhzhia Electrotechnical Professional College',
        },
      ],
      hasOccupation: [
        {
          '@type': 'Occupation',
          name: 'Full Stack Developer',
          occupationLocation: {
            '@type': 'City',
            name: 'Kyiv, Ukraine',
          },
        },
      ],
      sameAs: [
        'https://github.com/GreenFields-taster',
        'https://www.linkedin.com/in/anastasiia-horbachova/',
        'https://t.me/+380681813776',
      ],
      knowsAbout: [
        'Full Stack Development',
        'Web Development',
        'React',
        'React 19',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Node.js',
        'Express.js',
        'MedusaJS',
        'PostgreSQL',
        'MongoDB',
        'Docker',
        'Vue.js',
        'Frontend Development',
        'Backend Development',
        'E-commerce',
        'Payment Integration',
        'REST API Design',
        'CI/CD',
      ],
    },

    // WebSite Schema
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Anastasiia Horbachova Portfolio',
      url: 'https://anastasiiahorbachova.com',
      description: 'Personal portfolio and project showcase of Anastasiia Horbachova — Full Stack Developer based in Kyiv, Ukraine.',
      author: {
        '@type': 'Person',
        name: 'Anastasiia Horbachova',
      },
      inLanguage: 'en-US',
    },

    // ProfilePage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Anastasiia Horbachova',
        url: 'https://anastasiiahorbachova.com',
      },
    },

    // BreadcrumbList Schema for site navigation
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://anastasiiahorbachova.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: 'https://anastasiiahorbachova.com/about',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Projects',
          item: 'https://anastasiiahorbachova.com/projects',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'Contact',
          item: 'https://anastasiiahorbachova.com/contact',
        },
      ],
    },

    // ItemList Schema for Projects Portfolio
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Anastasiia Horbachova Projects Portfolio',
      description: 'Full-stack projects including e-commerce, fintech, medical consulting, and travel booking platforms.',
      numberOfItems: 6,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'SoftwareApplication',
            name: 'BC Fischer',
            description: 'Bilingual corporate website for an investment & construction company, custom i18n, Framer Motion animations.',
            applicationCategory: 'BusinessApplication',
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'SoftwareApplication',
            name: 'Just Sleep',
            description: 'Full-stack e-commerce on React 19 + MedusaJS v2 + PostgreSQL with payment (WayForPay), delivery integrations, and auth.',
            applicationCategory: 'ShoppingApplication',
          },
        },
        {
          '@type': 'ListItem',
          position: 3,
          item: {
            '@type': 'SoftwareApplication',
            name: 'BioSafe',
            description: 'Full-stack website for medical & veterinary lab consulting with reCAPTCHA v3 and Google Maps integration.',
            applicationCategory: 'HealthApplication',
          },
        },
        {
          '@type': 'ListItem',
          position: 4,
          item: {
            '@type': 'SoftwareApplication',
            name: 'TD Capital Market',
            description: 'Bilingual (EN/UK) construction company website with optimized 350+ photo gallery.',
            applicationCategory: 'BusinessApplication',
          },
        },
        {
          '@type': 'ListItem',
          position: 5,
          item: {
            '@type': 'SoftwareApplication',
            name: 'Cryptobit',
            description: 'Cryptocurrency exchange platform with real-time chat via SignalR, CoinGecko API, and admin analytics.',
            applicationCategory: 'FinanceApplication',
          },
        },
        {
          '@type': 'ListItem',
          position: 6,
          item: {
            '@type': 'SoftwareApplication',
            name: 'BusTour',
            description: 'Legacy travel booking platform frontend redesign with Vue.js.',
            applicationCategory: 'TravelApplication',
          },
        },
      ],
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
