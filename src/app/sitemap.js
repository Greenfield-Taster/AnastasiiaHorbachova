export default function sitemap() {
  const routes = ['', '/about', '/projects', '/contact', '/credentials'];
  return routes.map((route) => ({
    url: route,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
