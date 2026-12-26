import { fullAddress, isSet, site } from './site';
import { canonical, pages, shareImage } from './seo';
import type { Faq } from './content';

const ORG = `${site.url}/#organization`;
type Node = Record<string, unknown>;

const organization = (local: boolean): Node => ({
  '@type': local ? ['Organization', 'LocalBusiness'] : 'Organization',
  '@id': ORG,
  name: site.name,
  url: `${site.url}/`,
  logo: { '@type': 'ImageObject', url: site.url + site.logo },
  image: site.url + site.logo,
  description: 'Arboreal Labs builds custom inventory systems, CRMs and lead-generating websites for growing businesses in India.',
  email: site.email,
  telephone: site.phone,
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.region, addressCountry: 'IN' },
  sameAs: Object.values(site.social),
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, telephone: site.phone, url: `${site.url}/contact`, areaServed: 'IN' },
  ...(local && { areaServed: ['Mumbai', 'India'], hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}` }),
  ...(local && isSet(site.hours) && { openingHours: site.hours }),
});

function breadcrumb(path: string): Node {
  const crumbs = [{ name: 'Home', path: '/' }];
  const parts = path.split('/').filter(Boolean);
  parts.forEach((_, i) => { const p = '/' + parts.slice(0, i + 1).join('/'); crumbs.push({ name: pages[p][2], path: p }); });
  return { '@type': 'BreadcrumbList', '@id': `${canonical(path)}#breadcrumb`, itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: canonical(c.path) })) };
}

type Options = { type?: string; local?: boolean; service?: string; faqs?: Faq[]; article?: { headline: string; date: string; section: string; byTeam?: boolean; published?: string } };

export function Schema({ path, type = 'WebPage', local = false, service, faqs, article }: Options & { path: string }) {
  const url = canonical(path);
  const [title, description, name] = pages[path];
  const graph: Node[] = [
    organization(local),
    { '@type': type, '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en-IN', isPartOf: { '@id': `${site.url}/#website` }, publisher: { '@id': ORG }, ...(path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }) },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, publisher: { '@id': ORG } },
  ];
  if (path !== '/') graph.push(breadcrumb(path));
  if (service) graph.push({ '@type': 'Service', '@id': `${url}#service`, name, serviceType: service, description, url, provider: { '@id': ORG }, areaServed: [{ '@type': 'City', name: 'Mumbai' }, { '@type': 'Country', name: 'India' }] });
  if (faqs?.length) graph.push({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  if (article) graph.push({
    '@type': 'Article', '@id': `${url}#article`, headline: article.headline, description, datePublished: article.published ?? article.date, dateModified: article.date, articleSection: article.section,
    author: article.byTeam ? { '@id': ORG } : { '@type': 'Person', name: 'Arnav', url: `${site.url}/`, worksFor: { '@id': ORG } }, publisher: { '@id': ORG }, image: site.url + shareImage(path), mainEntityOfPage: { '@id': `${url}#webpage` },
  });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}
