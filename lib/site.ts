/** Site-wide facts shared by metadata, structured data and the sitemap. */
export const SITE_URL = 'https://www.lorenzweiss.de';
export const SITE_NAME = 'Lorenz Weiß';

export const PERSON_ID = `${SITE_URL}/#person`;

/** schema.org Person for the site's author. Twitter is retired, so it's left out. */
export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Lorenz Weiß',
  url: SITE_URL,
  image: `${SITE_URL}/images/data/avatar.png`,
  jobTitle: 'Senior Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Contentful', url: 'https://www.contentful.com' },
  sameAs: ['https://www.linkedin.com/in/lorenz-wei%C3%9F-032689165/', 'https://github.com/loweisz'],
};
