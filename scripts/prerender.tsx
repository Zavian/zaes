// Post-build step: writes every page as plain HTML, plus redirects and the crawler files
// (404.html, robots.txt, sitemap.xml, llms.txt, llms-full.txt) into dist/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';
import { aboutContent } from '../src/content/about';
import { cvData } from '../src/content/cv';
import { features, sideItems, timeline } from '../src/content/other';
import { projects } from '../src/content/projects';
import { otherSkills, skills } from '../src/content/skills';
import { workExperience } from '../src/content/work';
import { Route, SITE_URL, redirects, routes } from '../src/seo';
import { Project } from '../src/types';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');
const template = readFileSync(resolve(dist, 'index.html'), 'utf8');

const PERSON_ID = `${SITE_URL}/#person`;
const IMAGE_URL = `${SITE_URL}/android-chrome-512x512.png`;
const ROBOTS_INDEX = '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />';
const PAGE_SLOT = '<!--page-->';
const TEMPLATE_NOTE = /\s*<!-- Template:.*?-->/;

const write = (file: string, content: string) => {
  const target = resolve(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
  console.log(`  dist/${file}`);
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Replace exactly one occurrence, failing the build if the template no longer matches
const replaceOnce = (html: string, pattern: RegExp | string, replacement: string) => {
  if (!(typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html))) {
    throw new Error(`prerender: no match for ${pattern} in dist/index.html`);
  }
  return html.replace(pattern, () => replacement);
};

const setMeta = (html: string, attr: 'name' | 'property', key: string, content: string) =>
  replaceOnce(
    html,
    new RegExp(`<meta ${attr}="${key}" content="[^"]*"`),
    `<meta ${attr}="${key}" content="${escapeHtml(content)}"`
  );

const pageUrl = (path: string) => `${SITE_URL}${path}`;

// ---------- JSON-LD ----------

const homeJsonLd = () => {
  const [addressLocality, addressCountry] = cvData.location.split(', ');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: aboutContent.domain, inLanguage: 'en' },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: routes[0].title,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: {
          '@type': 'Person',
          '@id': PERSON_ID,
          name: aboutContent.name,
          alternateName: 'Zavian',
          jobTitle: aboutContent.role,
          description: cvData.overview,
          url: `${SITE_URL}/`,
          image: IMAGE_URL,
          email: `mailto:${cvData.email}`,
          address: { '@type': 'PostalAddress', addressLocality, addressCountry },
          worksFor: { '@type': 'Organization', name: workExperience.sites[0].name },
          sameAs: [cvData.github, cvData.linkedin],
          knowsAbout: skills.flatMap((skill) => skill.name.split(/, | and /)),
          knowsLanguage: cvData.languages.flatMap((l) => l.language.split(' / ')),
        },
      },
    ],
  };
};

const projectJsonLd = (project: Project) => {
  const url = pageUrl(`/projects/${project.id}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': project.software?.type ?? 'CreativeWork',
        '@id': `${url}#creativework`,
        ...(project.software && {
          operatingSystem: project.software.os,
          applicationCategory: 'DesignApplication',
          offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
        }),
        image: project.images.map((image) => pageUrl(image.src)),
        name: project.title,
        headline: project.subtitle,
        description: project.summary,
        url,
        keywords: project.technologies,
        author: { '@type': 'Person', '@id': PERSON_ID, name: aboutContent.name, url: `${SITE_URL}/` },
        sameAs: project.links.map((link) => link.url),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/#me` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
};

// ---------- HTML pages ----------

// React puts image preload hints in the body. They're not valid there, and the image is right below anyway
const renderApp = (route?: Route) =>
  renderToStaticMarkup(<App route={route} />).replace(/^(<link rel="preload"[^>]*>)+/, '');

// The first version of the site used /#project/<id>. Servers never see that part, so this needs a script
const OLD_LINKS = `<script>if (location.hash.startsWith('#project/')) location.replace('/projects/' + location.hash.slice(9))</script>`;

const renderPage = (route: Route) => {
  const canonical = pageUrl(route.path);
  const image = pageUrl(route.image);
  const jsonLd = JSON.stringify(route.project ? projectJsonLd(route.project) : homeJsonLd()).replace(/</g, '\\u003c');

  let html = replaceOnce(template, TEMPLATE_NOTE, '');
  html = replaceOnce(html, PAGE_SLOT, renderApp(route));
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${escapeHtml(canonical)}"`);
  html = setMeta(html, 'name', 'description', route.description);
  html = setMeta(html, 'property', 'og:type', route.project ? 'article' : 'profile');
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', route.imageAlt);
  html = setMeta(html, 'name', 'twitter:title', route.title);
  html = setMeta(html, 'name', 'twitter:description', route.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = setMeta(html, 'name', 'twitter:image:alt', route.imageAlt);
  const head = `  <script type="application/ld+json">${jsonLd}</script>\n${route.path === '/' ? `    ${OLD_LINKS}\n` : ''}  </head>`;
  return replaceOnce(html, '</head>', head);
};

const render404 = () => {
  let html = replaceOnce(template, TEMPLATE_NOTE, '');
  html = replaceOnce(html, PAGE_SLOT, renderApp());
  html = replaceOnce(html, /<title>[^<]*<\/title>/, '<title>Page not found | Emanuele Sbabo</title>');
  html = replaceOnce(html, ROBOTS_INDEX, '<meta name="robots" content="noindex" />');
  // Nothing to share or index here, so drop the tags that would stay empty
  return html.replace(/\s*<(?:meta (?:name|property)="(?:og:|twitter:|description)[^>]*|link rel="canonical"[^>]*)>/g, '');
};

const renderRedirect = (to: string) =>
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>This page has moved</title>
    <meta http-equiv="refresh" content="0; url=${to}" />
    <link rel="canonical" href="${pageUrl(to)}" />
  </head>
  <body><p>This page has moved. <a href="${to}">Open the new address</a>.</p></body>
</html>
`;

const outputFile = (path: string) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`);

// ---------- Markdown (llms.txt / llms-full.txt) ----------

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

const facts = bullets([
  `Role: ${aboutContent.role}`,
  `Location: ${aboutContent.location}`,
  `Employer: ${workExperience.company} (${workExperience.role}, ${workExperience.period})`,
  `Email: ${cvData.email}`,
  `GitHub: ${cvData.github}`,
  `LinkedIn: ${cvData.linkedin}`,
  `Website: ${SITE_URL}`,
]);

const llmsTxt = () =>
  [
    `# ${aboutContent.name} (${aboutContent.domain})`,
    `> ${cvData.overview}`,
    facts,
    '## Projects',
    bullets(projects.map((p) => `[${p.title}](${pageUrl(`/projects/${p.id}`)}): ${p.summary}`)),
    '## Work',
    bullets([
      `${workExperience.role} at ${workExperience.company} (${workExperience.period}, ${workExperience.location}): ${workExperience.intro}`,
      ...workExperience.stories.map((story) => `${story.title} (${story.used})`),
    ]),
    '## Optional',
    bullets([
      `[CV (PDF)](${SITE_URL}/cv.pdf): Full curriculum vitae`,
      `[Full site content](${SITE_URL}/llms-full.txt): Every section of ${aboutContent.domain} as a single markdown document`,
    ]),
  ].join('\n\n') + '\n';

const markdownLink = (link: { label: string; url: string }) =>
  `[${link.label}](${link.url.startsWith('/') ? pageUrl(link.url) : link.url})`;

const projectMarkdown = (p: Project) =>
  [
    `### ${p.title}`,
    p.subtitle,
    bullets([
      `URL: ${pageUrl(`/projects/${p.id}`)}`,
      `Period: ${p.period}`,
      `Technologies: ${p.technologies.join(', ')}`,
      ...p.links.map(markdownLink),
    ]),
    ...p.intro,
    ...p.sections.flatMap((s) => [
      `#### ${s.title}`,
      ...(s.paragraphs ?? []),
      ...(s.list ? [bullets(s.list)] : []),
      ...(s.items ? [bullets(s.items.map((item) => `${item.title}: ${item.text}`))] : []),
      ...(s.code ? ['```\n' + s.code + '\n```'] : []),
    ]),
  ].join('\n\n');

const llmsFullTxt = () =>
  [
    `# ${aboutContent.name} (${aboutContent.domain})`,
    `> ${cvData.overview}`,
    facts,
    '## About',
    ...aboutContent.intro,
    '## Work',
    `### ${workExperience.role}, ${workExperience.company}`,
    `${workExperience.period}, ${workExperience.location}`,
    workExperience.intro,
    bullets(workExperience.sites.map((site) => `[${site.name}](${site.url}): ${site.text}`)),
    ...workExperience.stories.flatMap((story) => [`#### ${story.title}`, story.used, ...story.paragraphs]),
    '## Outside work',
    ...features.flatMap((feature) => [`### ${feature.title}`, ...feature.paragraphs]),
    ...sideItems.flatMap((item) => [`### ${item.title}`, item.text]),
    bullets(timeline.map((entry) => `${entry.year}: ${entry.text}`)),
    '## Projects',
    ...projects.map(projectMarkdown),
    '## Skills',
    bullets(skills.map((skill) => `${skill.name}: ${skill.use}`)),
    otherSkills,
    '## Languages',
    bullets(cvData.languages.map((l) => `${l.language}: ${l.level}`)),
    '## Education',
    ...cvData.education.flatMap((e) => [
      `### ${e.degree}`,
      `${e.institution}, ${e.location} · ${e.period}`,
      ...(e.description ? [e.description] : []),
    ]),
  ].join('\n\n') + '\n';

// ---------- Output ----------

console.log('Prerendering:');

for (const route of routes) {
  write(outputFile(route.path), renderPage(route));
}

for (const { path, to } of redirects) {
  write(outputFile(path), renderRedirect(to));
}

// GitHub Pages serves this for unknown addresses, never indexed
write('404.html', render404());

write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const lastmod = new Date().toISOString().slice(0, 10);
const sitemapPaths = [...routes.map((route) => route.path), '/cv.pdf'];
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapPaths.map((path) => `  <url><loc>${pageUrl(path)}</loc><lastmod>${lastmod}</lastmod></url>\n`).join('') +
    `</urlset>\n`
);

write('llms.txt', llmsTxt());
write('llms-full.txt', llmsFullTxt());
