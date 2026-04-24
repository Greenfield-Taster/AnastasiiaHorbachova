export default function sitemap() {
  const baseUrl = 'https://anastasiiahorbachova.com';
  const projectIds = ['bc-fischer', 'just-sleep', 'biosafe', 'td-capital-market', 'cryptobit', 'bustour'];

  const staticRoutes = ['', '/about', '/projects', '/contact', '/credentials'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const projectRoutes = projectIds.map((id) => ({
    url: `${baseUrl}/work-details/${id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
