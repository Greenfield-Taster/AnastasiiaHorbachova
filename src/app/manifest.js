export default function manifest() {
  return {
    name: 'Anastasiia Horbachova - Full Stack Developer',
    short_name: 'A. Horbachova',
    description: 'Portfolio of Anastasiia Horbachova — Full Stack Developer based in Kyiv, Ukraine.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0F0F0F',
    theme_color: '#5B78F6',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
