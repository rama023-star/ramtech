import { defaultSiteConfig } from '../config/siteConfig';

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbEntry[];
  schemaType?: 'Organization' | 'Service' | 'Article' | 'WebPage';
  noindex?: boolean;
  image?: { path: string; width: number; height: number; alt: string };
  serviceSchemaData?: {
    name: string;
    description: string;
    serviceType: string;
  };
  articleSchemaData?: {
    headline: string;
    description: string;
    author: string;
    datePublished: string;
  };
}

export function buildPageSEO(config: SEOConfig) {
  const baseUrl = `https://${defaultSiteConfig.domain.primaryDomain}`;
  const fullTitle = `${config.title} | RAM TECH`;
  const url = `${baseUrl}${config.path}`;
  const image = config.image ?? { path: '/brand/ram-tech-logo.jpeg', width: 1280, height: 1081, alt: 'RAM TECH company logo' };

  // Build JSON-LD Graph
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: defaultSiteConfig.company.name,
      url: baseUrl,
      logo: `${baseUrl}/brand/ram-tech-logo.jpeg`,
      ...(defaultSiteConfig.contact.isConfigured ? {
        ...(defaultSiteConfig.contact.email ? { email: defaultSiteConfig.contact.email } : {}),
        ...(defaultSiteConfig.contact.phone ? { telephone: defaultSiteConfig.contact.phone.replace(/[^+\d]/g, '') } : {}),
      } : {}),
      slogan: defaultSiteConfig.company.tagline,
      description: defaultSiteConfig.company.shortDescription,
      areaServed: [
        { '@type': 'Country', name: 'Uganda' },
        { '@type': 'Continent', name: 'Africa' },
      ],
      knowsAbout: [
        'Custom Software Development',
        'Website Design and Development',
        'Business Management Systems',
        'IT Infrastructure and Networking',
        'Cybersecurity',
        'CCTV and Surveillance',
        'Biometric Access Control',
        'Cloud Computing',
        'Artificial Intelligence and Automation',
        'Data Analytics and Business Intelligence',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: defaultSiteConfig.company.name,
      url: `${baseUrl}/`,
      inLanguage: 'en',
      publisher: { '@id': `${baseUrl}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: config.title,
      description: config.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${baseUrl}/#website` },
      about: { '@id': `${baseUrl}/#organization` },
      ...(config.breadcrumbs?.length ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      ...(config.schemaType === 'Service' && config.serviceSchemaData ? { mainEntity: { '@id': `${url}#service` } } : {}),
      ...(config.schemaType === 'Article' && config.articleSchemaData ? { mainEntity: { '@id': `${url}#article` } } : {}),
    },
  ];

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: baseUrl,
        },
        ...config.breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 2,
          name: crumb.name,
          item: `${baseUrl}${crumb.path}`,
        })),
      ],
    });
  }

  if (config.schemaType === 'Service' && config.serviceSchemaData) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      url,
      name: config.serviceSchemaData.name,
      description: config.serviceSchemaData.description,
      serviceType: config.serviceSchemaData.serviceType,
      provider: {
        '@id': `${baseUrl}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Uganda',
      },
    });
  }

  if (config.schemaType === 'Article' && config.articleSchemaData) {
    graph.push({
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: config.articleSchemaData.headline,
      description: config.articleSchemaData.description,
      datePublished: config.articleSchemaData.datePublished,
      mainEntityOfPage: url,
      image: `${baseUrl}${image.path}`,
      author: {
        '@type': 'Organization',
        name: config.articleSchemaData.author,
      },
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
    });
  }

  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return { title: fullTitle, description: config.description, url, image: { ...image, url: `${baseUrl}${image.path}` },
    type: config.schemaType === 'Article' ? 'article' : 'website', robots: config.noindex ? 'noindex, follow' : 'index, follow', jsonLdPayload };
}

const escapeHTML = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderSEOHead(config: SEOConfig): string {
  const seo = buildPageSEO(config);
  const meta = (key: string, value: string, property = false) => `<meta ${property ? 'property' : 'name'}="${key}" content="${escapeHTML(value)}">`;
  return [`<title>${escapeHTML(seo.title)}</title>`, meta('description', seo.description), meta('robots', seo.robots),
    `<link rel="canonical" href="${escapeHTML(seo.url)}">`,
    ...Object.entries({ 'og:title': seo.title, 'og:description': seo.description, 'og:url': seo.url, 'og:type': seo.type,
      'og:site_name': 'RAM TECH', 'og:locale': 'en_UG', 'og:image': seo.image.url, 'og:image:width': String(seo.image.width),
      'og:image:height': String(seo.image.height), 'og:image:alt': seo.image.alt }).map(([k,v]) => meta(k,v,true)),
    ...Object.entries({ 'twitter:card': 'summary_large_image', 'twitter:title': seo.title, 'twitter:description': seo.description,
      'twitter:image': seo.image.url, 'twitter:image:alt': seo.image.alt }).map(([k,v]) => meta(k,v)),
    `<script id="ramtech-json-ld" type="application/ld+json">${JSON.stringify(seo.jsonLdPayload).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
}

export function applyPageSEO(config: SEOConfig) {
  const seo = buildPageSEO(config);
  document.title = seo.title;
  const metas = { description: seo.description, robots: seo.robots, 'twitter:card': 'summary_large_image',
    'twitter:title': seo.title, 'twitter:description': seo.description, 'twitter:image': seo.image.url, 'twitter:image:alt': seo.image.alt };
  const properties = { 'og:title': seo.title, 'og:description': seo.description, 'og:url': seo.url, 'og:type': seo.type,
    'og:site_name': 'RAM TECH', 'og:locale': 'en_UG', 'og:image': seo.image.url,
    'og:image:width': String(seo.image.width), 'og:image:height': String(seo.image.height), 'og:image:alt': seo.image.alt };
  for (const [attribute, entries] of [['name', metas], ['property', properties]] as const) {
    for (const [key,value] of Object.entries(entries)) {
      let meta = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!meta) { meta = document.createElement('meta'); meta.setAttribute(attribute, key); document.head.appendChild(meta); }
      meta.setAttribute('content', value);
    }
  }
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel','canonical'); document.head.appendChild(canonical); }
  canonical.setAttribute('href', seo.url);
  let scriptEl = document.getElementById('ramtech-json-ld');
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'ramtech-json-ld';
    scriptEl.setAttribute('type', 'application/ld+json');
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(seo.jsonLdPayload);
}
