/** schema.org JSON-LD. Built as an object, so quotes in titles can't break it. */
export const structuredData = (page, { site, layout, title, description, image, date, modified, tags }) => {
  const url = site.url + page.url;
  const person = {
    '@type': 'Person',
    '@id': `${site.url}/#markus`,
    name: site.author.name,
    url: `${site.url}/about/`,
    jobTitle: 'Principal',
    worksFor: { '@type': 'Organization', name: 'Adobe' },
    homeLocation: { '@type': 'Place', name: site.author.location },
    sameAs: site.socialLinks.map((link) => link.url),
  };
  let data = null;
  if (layout === 'home') {
    data = [
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, description: site.description, inLanguage: site.language, author: { '@id': person['@id'] } },
      person,
    ];
  } else if (page.url === '/about/') {
    data = [{ '@type': 'ProfilePage', url, name: title, mainEntity: { '@id': person['@id'] } }, person];
  } else if (layout === 'post') {
    data = [
      {
        '@type': 'BlogPosting',
        '@id': url,
        url,
        mainEntityOfPage: url,
        headline: title,
        description,
        image,
        datePublished: new Date(date).toISOString(),
        dateModified: new Date(modified || date).toISOString(),
        inLanguage: site.language,
        keywords: (tags || []).filter((tag) => tag !== 'posts').join(', '),
        author: { '@id': person['@id'] },
      },
      person,
    ];
  }
  if (!data) return '';
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
};
