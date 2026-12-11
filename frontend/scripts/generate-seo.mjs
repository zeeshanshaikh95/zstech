import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE,
  aboutPage,
  homeMeta,
  locationPages,
  sectionPages,
  servicePages,
} from '../src/data/pages.js';
import siteData from '../../backend/data/siteData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, '../dist');
const today = new Date().toISOString().slice(0, 10);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const esc = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function replaceMeta(html, { title, description, url }) {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="description" content="${esc(description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:title" content="${esc(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta property="og:description" content="${esc(description)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:title" content="${esc(title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
      `<meta name="twitter:description" content="${esc(description)}" />`
    );
}

function businessNode(areaServed) {
  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: ['ZS Tech Digital Studio', 'zstech.space', 'ZS Tech Hyderabad', 'ZS Tech India'],
    url: `${SITE.url}/`,
    logo: `${SITE.url}/logo.png`,
    image: `${SITE.url}/og-image.png`,
    email: SITE.email,
    telephone: SITE.phoneRaw,
    description:
      'ZS Tech (zstech.space) is a web development and custom software studio based in Hyderabad, India. We build websites, business apps, extensions and systems for businesses in Hyderabad, Mumbai, across India and internationally.',
    disambiguatingDescription:
      'ZS Tech (zstech.space) is an independent web development studio based in Hyderabad, India. It is not affiliated with ZSTECH LTD (zstech.uk), ZS Tech Industrial Solutions (zstech.com.pk), or other companies using a similar name.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    areaServed,
    sameAs: [
      SITE.instagram,
      'https://followloop.zstech.space/',
      'https://my.zstech.space/',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phoneRaw,
      email: SITE.email,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    founder: {
      '@type': 'Person',
      name: 'Shaikh Zeeshan',
      jobTitle: 'Founder & Developer',
    },
  };
}

function breadcrumbNode(url, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function faqNode(url, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

const defaultArea = [
  { '@type': 'City', name: 'Hyderabad' },
  { '@type': 'City', name: 'Mumbai' },
  { '@type': 'Country', name: 'India' },
  { '@type': 'Place', name: 'Worldwide' },
];

function serviceSchema(page, url, areaServed, crumbs) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(areaServed),
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: ['zstech.space', 'ZS Tech Hyderabad', 'ZS Tech India'],
        publisher: { '@id': `${SITE.url}/#business` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.h1,
        serviceType: page.nav,
        description: page.metaDescription,
        url,
        provider: { '@id': `${SITE.url}/#business` },
        areaServed,
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE.url}/og-image.png`,
          width: 1200,
          height: 630,
        },
        inLanguage: 'en-IN',
        dateModified: today,
      },
      breadcrumbNode(url, crumbs),
      faqNode(url, page.faqs ?? []),
    ],
  };
}

function aboutSchema() {
  const url = `${SITE.url}/about/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(defaultArea),
      {
        '@type': 'AboutPage',
        '@id': `${url}#webpage`,
        url,
        name: aboutPage.metaTitle,
        description: aboutPage.metaDescription,
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#business` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        inLanguage: 'en-IN',
        dateModified: today,
      },
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#founder`,
        name: 'Shaikh Zeeshan',
        jobTitle: 'Founder & Developer',
        worksFor: { '@id': `${SITE.url}/#business` },
        url: `${SITE.url}/about/`,
      },
      breadcrumbNode(url, [
        { name: 'Home', url: `${SITE.url}/` },
        { name: 'About', url },
      ]),
    ],
  };
}

function sectionSchema(page, url) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      businessNode(defaultArea),
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: SITE.name,
        alternateName: ['zstech.space', 'ZS Tech Hyderabad', 'ZS Tech India'],
        publisher: { '@id': `${SITE.url}/#business` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: { '@id': `${SITE.url}/#website` },
        about: { '@id': `${SITE.url}/#business` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE.url}/og-image.png`,
          width: 1200,
          height: 630,
        },
        inLanguage: 'en-IN',
        dateModified: today,
      },
      breadcrumbNode(url, [
        { name: 'Home', url: `${SITE.url}/` },
        { name: page.nav, url },
      ]),
    ],
  };
}

function withSchema(html, schema) {
  const entities = schema['@graph']
    ? schema['@graph'].map((entity) => ({ '@context': 'https://schema.org', ...entity }))
    : schema;
  return html.replace(
    /<script type="application\/ld\+json" id="page-schema">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="page-schema">${JSON.stringify(entities)}</script>`
  );
}

function noscriptFor(page, url) {
  const sections = page.sections
    .map(
      (section) =>
        `<h2>${esc(section.h2)}</h2>${section.body
          .map((paragraph) => `<p>${esc(paragraph)}</p>`)
          .join('')}`
    )
    .join('');

  const includes = page.includes
    ? `<h2>What's included</h2><ul>${page.includes
        .map((item) => `<li>${esc(item)}</li>`)
        .join('')}</ul>`
    : '';

  const faqs = page.faqs
    ? `<h2>Frequently asked questions</h2>${page.faqs
        .map(
          (item) =>
            `<h3>${esc(item.q)}</h3><p>${esc(item.a)}</p>`
        )
        .join('')}`
    : '';

  const facts = page.facts
    ? `<h2>At a glance</h2><ul>${page.facts
        .map(([label, value]) => `<li><strong>${esc(label)}:</strong> ${esc(value)}</li>`)
        .join('')}</ul>`
    : '';

  return `<noscript><div style="max-width:760px;margin:12vh auto;padding:0 24px;font-family:system-ui,sans-serif;color:#eef6ff;background:#060a11;line-height:1.65;">
  <p><a style="color:#6fe6ff;" href="/">ZS Tech</a> · <a style="color:#6fe6ff;" href="${url}">${esc(page.nav ?? page.kicker)}</a></p>
  <h1 style="font-size:34px;line-height:1.15;">${esc(page.h1)}</h1>
  <p style="color:#9fb0c4;">${esc(page.lead)}</p>
  ${sections}
  ${includes}
  ${faqs}
  ${facts}
  <p style="color:#9fb0c4;">ZS Tech is based in Hyderabad, Telangana, India and works with businesses in Hyderabad, Mumbai and across India. Email <a style="color:#6fe6ff;" href="mailto:zstech103@gmail.com">zstech103@gmail.com</a> or call <a style="color:#6fe6ff;" href="tel:+919869706422">+91 98697 06442</a>.</p>
  <p><a style="color:#6fe6ff;" href="/#contact">Start a project</a> · <a style="color:#6fe6ff;" href="/#services">All services</a> · <a style="color:#6fe6ff;" href="/about/">About ZS Tech</a></p>
</div></noscript>`;
}

function sectionNoscript(page, url) {
  return `<noscript><div style="max-width:760px;margin:12vh auto;padding:0 24px;font-family:system-ui,sans-serif;color:#eef6ff;background:#060a11;line-height:1.65;">
  <p><a style="color:#6fe6ff;" href="/">ZS Tech</a> · <a style="color:#6fe6ff;" href="${url}">${esc(page.nav)}</a></p>
  <h1 style="font-size:34px;line-height:1.15;">${esc(page.h1)}</h1>
  <p style="color:#9fb0c4;">${esc(page.lead)}</p>
  <p style="color:#9fb0c4;">ZS Tech is based in Hyderabad, Telangana, India and works with businesses in Hyderabad, Mumbai and across India. Email <a style="color:#6fe6ff;" href="mailto:zstech103@gmail.com">zstech103@gmail.com</a> or call <a style="color:#6fe6ff;" href="tel:+919869706422">+91 98697 06442</a>.</p>
  <p><a style="color:#6fe6ff;" href="/services/">Services</a> · <a style="color:#6fe6ff;" href="/systems/">Systems</a> · <a style="color:#6fe6ff;" href="/work/">Work</a> · <a style="color:#6fe6ff;" href="/social/">Social</a> · <a style="color:#6fe6ff;" href="/process/">Process</a> · <a style="color:#6fe6ff;" href="/contact/">Contact</a> · <a style="color:#6fe6ff;" href="/about/">About ZS Tech</a></p>
</div></noscript>`;
}

const stripNoscript = (html) => html.replace(/<noscript>[\s\S]*?<\/noscript>/, '');

const injectRoot = (html, content) =>
  html.replace('<div id="root"></div>', `<div id="root">${content}</div>`);

const staticFor = (page, url) =>
  noscriptFor(page, url)
    .replace(/^<noscript>/, '')
    .replace(/<\/noscript>\s*$/, '');

const sectionStaticFor = (page, url) =>
  sectionNoscript(page, url)
    .replace(/^<noscript>/, '')
    .replace(/<\/noscript>\s*$/, '');

function homeFallback() {
  const serviceList = siteData.services
    .map(
      (service) =>
        `<li><strong>${esc(service.title)}</strong> — ${esc(service.description)} <a href="/services/${service.id}/">Learn more</a></li>`
    )
    .join('');
  const projectList = siteData.projects
    .slice(0, 4)
    .map(
      (project) =>
        `<li><strong>${esc(project.name)}</strong> — ${esc(project.summary || project.description)}</li>`
    )
    .join('');
  const locationList = locationPages
    .map(
      (page) =>
        `<li><a href="/locations/${page.slug}/">${esc(page.nav)} web development</a></li>`
    )
    .join('');
  const faqList = siteData.faq
    .slice(0, 5)
    .map((item) => `<h3>${esc(item.q)}</h3><p>${esc(item.a)}</p>`)
    .join('');
  const email = siteData.contact?.email || SITE.email;
  const phone = siteData.contact?.phone || SITE.phone;

  return `<div class="seo-fallback" style="max-width:860px;margin:0 auto;padding:48px 24px;font-family:system-ui,sans-serif;color:#eef6ff;background:#060a11;line-height:1.65;">
  <p style="color:#9fb0c4;"><a style="color:#6fe6ff;" href="/">ZS Tech</a> · zstech.space · Hyderabad · Mumbai · India &amp; worldwide</p>
  <h1 style="font-size:38px;line-height:1.12;">ZS Tech — web development, apps and software in Hyderabad &amp; Mumbai</h1>
  <p style="color:#9fb0c4;">ZS Tech (zstech.space) is an independent web development and custom software studio based in Hyderabad, Telangana, India. We build custom websites, business apps, browser extensions and business systems for businesses in Hyderabad, Mumbai, across India and internationally. We also provide social media management and SEO.</p>
  <p style="color:#9fb0c4;"><strong>Not the same company:</strong> ZS Tech (zstech.space) is not affiliated with ZSTECH LTD (zstech.uk), ZS Tech Industrial Solutions (zstech.com.pk), or other companies using a similar name.</p>
  <h2 style="font-size:22px;margin-top:28px;">Services</h2>
  <ul style="color:#9fb0c4;padding-left:22px;">${serviceList}</ul>
  <h2 style="font-size:22px;margin-top:28px;">Selected work</h2>
  <ul style="color:#9fb0c4;padding-left:22px;">${projectList}</ul>
  <h2 style="font-size:22px;margin-top:28px;">Locations</h2>
  <ul style="color:#9fb0c4;padding-left:22px;">${locationList}</ul>
  <h2 style="font-size:22px;margin-top:28px;">About ZS Tech</h2>
  <p style="color:#9fb0c4;">ZS Tech is led by founder and developer Shaikh Zeeshan. The studio works with small businesses, clinics, salons, studios, restaurants, D2C brands and growing teams that need a credible website, a business app, an extension, custom software, social media management or SEO.</p>
  <h2 style="font-size:22px;margin-top:28px;">Frequently asked questions</h2>
  <div style="color:#9fb0c4;">${faqList}</div>
  <h2 style="font-size:22px;margin-top:28px;">Contact ZS Tech</h2>
  <p style="color:#9fb0c4;">Email <a style="color:#6fe6ff;" href="mailto:${esc(email)}">${esc(email)}</a> or call <a style="color:#6fe6ff;" href="tel:${esc(SITE.phoneRaw)}">${esc(phone)}</a>. Hyderabad · Mumbai · India &amp; worldwide.</p>
  <p><a style="color:#6fe6ff;" href="/contact/">Start a project</a> · <a style="color:#6fe6ff;" href="/about/">About ZS Tech</a> · <a style="color:#6fe6ff;" href="/llms.txt">Site summary for AI</a></p>
</div>`;
}

{
  const url = `${SITE.url}/`;
  let html = stripNoscript(template);
  html = replaceMeta(html, {
    title: homeMeta.title,
    description: homeMeta.description,
    url,
  });
  html = injectRoot(html, homeFallback());
  await writeFile(path.join(dist, 'index.html'), html);
}

async function writeRoute(routePath, html) {
  const dir = path.join(dist, routePath.replace(/^\/|\/$/g, ''));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
}

for (const page of sectionPages) {
  const url = `${SITE.url}${page.path}`;
  let html = replaceMeta(template, {
    title: page.metaTitle,
    description: page.metaDescription,
    url,
  });
  html = withSchema(html, sectionSchema(page, url));
  html = injectRoot(stripNoscript(html), sectionStaticFor(page, url));
  await writeRoute(page.path, html);
}

for (const page of servicePages) {
  const routePath = `/services/${page.slug}/`;
  const url = `${SITE.url}${routePath}`;
  let html = replaceMeta(template, {
    title: page.metaTitle,
    description: page.metaDescription,
    url,
  });
  html = withSchema(
    html,
    serviceSchema(page, url, defaultArea, [
      { name: 'Home', url: `${SITE.url}/` },
      { name: 'Services', url: `${SITE.url}/#services` },
      { name: page.nav, url },
    ])
  );
  html = injectRoot(stripNoscript(html), staticFor(page, url));
  await writeRoute(routePath, html);
}

for (const page of locationPages) {
  const routePath = `/locations/${page.slug}/`;
  const url = `${SITE.url}${routePath}`;
  const areaServed = [
    { '@type': 'City', name: page.nav },
    { '@type': 'Country', name: 'India' },
  ];
  let html = replaceMeta(template, {
    title: page.metaTitle,
    description: page.metaDescription,
    url,
  });
  html = withSchema(
    html,
    serviceSchema(page, url, areaServed, [
      { name: 'Home', url: `${SITE.url}/` },
      { name: 'Locations', url: `${SITE.url}/#about` },
      { name: page.nav, url },
    ])
  );
  html = injectRoot(stripNoscript(html), staticFor(page, url));
  await writeRoute(routePath, html);
}

{
  const routePath = '/about/';
  const url = `${SITE.url}${routePath}`;
  let html = replaceMeta(template, {
    title: aboutPage.metaTitle,
    description: aboutPage.metaDescription,
    url,
  });
  html = withSchema(html, aboutSchema());
  html = injectRoot(stripNoscript(html), staticFor(aboutPage, url));
  await writeRoute(routePath, html);
}

{
  const url = `${SITE.url}/404.html`;
  let html = replaceMeta(template, {
    title: 'Page not found | ZS Tech',
    description:
      'The page you are looking for could not be found. Explore ZS Tech services or get in touch.',
    url,
  });
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/s,
    '<meta name="robots" content="noindex,follow" />'
  );
  html = withSchema(html, {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Page not found | ZS Tech',
        description: 'The page you are looking for could not be found.',
        isPartOf: { '@id': `${SITE.url}/#website` },
        inLanguage: 'en-IN',
      },
    ],
  });
  await writeFile(path.join(dist, '404.html'), html);
}

const sitemapUrls = [
  { loc: `${SITE.url}/`, priority: '1.0', changefreq: 'weekly' },
  ...sectionPages.map((page) => ({
    loc: `${SITE.url}${page.path}`,
    priority: '0.9',
    changefreq: 'monthly',
  })),
  ...servicePages.map((page) => ({
    loc: `${SITE.url}/services/${page.slug}/`,
    priority: '0.9',
    changefreq: 'monthly',
  })),
  ...locationPages.map((page) => ({
    loc: `${SITE.url}/locations/${page.slug}/`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  {
    loc: `${SITE.url}/about/`,
    priority: '0.6',
    changefreq: 'yearly',
  },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

console.log(
  `SEO: generated ${sectionPages.length} section pages, ${servicePages.length} service pages, ${locationPages.length} location pages, about, 404 and sitemap.`
);
