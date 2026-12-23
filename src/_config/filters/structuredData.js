const person = (site) => ({
  '@type': 'Person',
  '@id': `${site.url}/#markus`,
  name: site.author.name,
  url: `${site.url}/about/`,
  jobTitle: 'Principal',
  worksFor: { '@type': 'Organization', name: 'Adobe' },
  sameAs: site.socialLinks.map((link) => link.url),
});

const toJson = (graph) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');

export const homeSchema = (site) =>
  toJson([
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: site.language,
      publisher: { '@id': `${site.url}/#markus` },
    },
    person(site),
  ]);

export const postSchema = (site, { url, title, description, date, modified, tags, image }) =>
  toJson([
    {
      '@type': 'BlogPosting',
      '@id': `${site.url}${url}`,
      url: `${site.url}${url}`,
      mainEntityOfPage: `${site.url}${url}`,
      headline: title,
      description,
      image,
      datePublished: new Date(date).toISOString(),
      dateModified: new Date(modified || date).toISOString(),
      keywords: (tags || []).filter((tag) => tag !== 'posts').join(', '),
      inLanguage: site.language,
      author: { '@id': `${site.url}/#markus` },
      publisher: { '@id': `${site.url}/#markus` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Archive', item: `${site.url}/archive/` },
        { '@type': 'ListItem', position: 3, name: title },
      ],
    },
    person(site),
  ]);
