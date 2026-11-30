// Page-level metadata (title, description, canonical, hreflang) and the 404 page.
import { LANGS, LANG_BOOT, LINKS, SITE, html, lang, page } from './lib.mjs';

export function headMeta(L) {
  const { t } = L;
  const title = t('Demiralp Öztürk · Full-Stack Software Engineer', 'Demiralp Öztürk · Full-Stack Yazılım Mühendisi');
  const description = t(
    'Full-stack software engineer in İstanbul. The one-person engineering department behind CRMs, finance and approval systems, ERP integrations, bots, desktop, mobile and web systems running in production.',
    "İstanbul'da full-stack yazılım mühendisi. Canlıda çalışan CRM, finans ve onay sistemleri, ERP entegrasyonları, botlar, masaüstü, mobil ve web sistemlerinin arkasındaki tek kişilik yazılım departmanı."
  );
  const url = SITE + L.path;
  const image = `${SITE}/assets/og/og-${L.code}.jpg`;
  const imageAlt = t(
    'Demiralp Öztürk, Full-Stack Software Engineer in İstanbul. One-person engineering department.',
    'Demiralp Öztürk, İstanbul’da Full-Stack Yazılım Mühendisi. Tek kişilik yazılım departmanı.'
  );
  const person = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: L.code,
    mainEntity: {
      '@type': 'Person',
      name: 'Demiralp Öztürk',
      jobTitle: t('Full-Stack Software Engineer', 'Full-Stack Yazılım Mühendisi'),
      url: SITE + '/',
      image,
      address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
      worksFor: { '@type': 'Organization', name: 'Aslan Group' },
      sameAs: [LINKS.linkedin, LINKS.github],
      knowsAbout: [
        'Full-stack development', 'CRM systems', 'ERP integration', 'NestJS', 'Next.js', 'React', 'Expo',
        '.NET', 'C#', 'Python', 'FastAPI', 'TypeScript', 'PostgreSQL', 'SQL Server', 'Ubuntu', 'Nginx',
      ],
    },
  };
  const og = OG_LOCALE[L.code];
  const head = [
    '<meta name="author" content="Demiralp Öztürk">',
    '<meta name="robots" content="index, follow">',
    '<meta property="og:type" content="profile">',
    '<meta property="og:site_name" content="Demiralp Öztürk">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${imageAlt}">`,
    `<meta property="og:locale" content="${og.locale}">`,
    `<meta property="og:locale:alternate" content="${og.alternate}">`,
    '<meta property="profile:first_name" content="Demiralp">',
    '<meta property="profile:last_name" content="Öztürk">',
    '<meta property="profile:username" content="demiralpozturk">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<meta name="twitter:image:alt" content="${imageAlt}">`,
    `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
  ].join('\n');
  return {
    title,
    description,
    canonical: url,
    alternates: [
      ['en', SITE + LANGS.en.path],
      ['tr', SITE + LANGS.tr.path],
      ['x-default', SITE + LANGS.en.path],
    ],
    head: head + '\n',
    boot: L.code === 'en' ? LANG_BOOT : '',
  };
}

const OG_LOCALE = {
  en: { locale: 'en_US', alternate: 'tr_TR' },
  tr: { locale: 'tr_TR', alternate: 'en_US' },
};

export function notFound(css) {
  const L = lang('en');
  const body = html`<section class="not-found">
  <div class="wrap">
    <p class="kicker">404</p>
    <h1>Page not found</h1>
    <p class="lead" lang="tr">Sayfa bulunamadı.</p>
    <p class="cta-row">
      <a class="btn btn-primary" href="/">Home</a>
      <a class="btn btn-ghost" href="/tr/" hreflang="tr" lang="tr">Ana sayfa</a>
    </p>
  </div>
</section>`;
  return page({
    L,
    css,
    body,
    title: '404 · Demiralp Öztürk',
    description: 'Page not found.',
    head: '<meta name="robots" content="noindex">\n',
  });
}
