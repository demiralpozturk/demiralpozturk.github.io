// Shared helpers for the static site generator: language helper, icons and the page shell.

export const SITE = 'https://demiralpozturk.github.io';

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/demiralp-%C3%B6zt%C3%BCrk/',
  github: 'https://github.com/demiralpozturk',
};

export const LANGS = {
  en: { path: '/', locale: 'en_US', other: 'tr' },
  tr: { path: '/tr/', locale: 'tr_TR', other: 'en' },
};

/** Language context passed to every section renderer. */
export function lang(code) {
  return {
    code,
    path: LANGS[code].path,
    /** Pick the string for the current language. */
    t: (en, tr) => (code === 'tr' ? tr : en),
  };
}

/** Join template values; arrays are concatenated, null/undefined/false are dropped. */
export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => {
    if (Array.isArray(v)) out += v.join('');
    else if (v !== null && v !== undefined && v !== false) out += v;
    out += strings[i + 1];
  });
  return out;
}

const ICONS = {
  github:
    '<path fill="currentColor" stroke="none" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>',
  linkedin:
    '<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
  banknote: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  phone: '<rect x="6.5" y="2" width="11" height="20" rx="2.5"/><path d="M11 18h2"/>',
  monitor: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M10 4h4M9 13v2M15 13v2M2 13v3M22 13v3"/>',
  sparkles: '<path d="M11 3.5 12.8 8 17.5 9.8 12.8 11.6 11 16.3 9.2 11.6 4.5 9.8 9.2 8 11 3.5Z"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  database: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
};

/** Inline SVG icon; decorative by default (aria-hidden). */
export function icon(name, cls = 'icon') {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** Inline script that runs before first paint: theme from storage or the OS, no flash. */
export const THEME_BOOT =
  "(function(){var d=document.documentElement,t;d.className+=' js';try{t=localStorage.getItem('theme')}catch(e){}" +
  "if(t!=='light'&&t!=='dark')t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';" +
  "d.setAttribute('data-theme',t)})();";

/** Root page only: send visitors to /tr/ if they chose Turkish, or if the browser prefers it and no choice is stored. */
export const LANG_BOOT =
  "(function(){var l;try{l=localStorage.getItem('lang')}catch(e){}if(!l){var a=navigator.languages||[navigator.language||''];" +
  "for(var i=0;i<a.length;i++){var m=/^(tr|en)\\b/i.exec(a[i]||'');if(m){l=m[1].toLowerCase();break}}}" +
  "if(l==='tr')location.replace('/tr/'+location.hash)})();";

/** Header with brand, section nav, language switch and theme toggle. */
export function header(L) {
  const { t } = L;
  const nav = [
    ['#systems', t('Systems', 'Sistemler')],
    ['#projects', t('Open source', 'Açık kaynak')],
    ['#stack', t('Stack', 'Teknolojiler')],
    ['#contact', t('Contact', 'İletişim')],
  ];
  const langLink = (code, label, name) =>
    `<a href="${LANGS[code].path}" hreflang="${code}" lang="${code}" data-lang-link${
      L.code === code ? ' aria-current="true"' : ''
    }><span aria-hidden="true">${label}</span><span class="sr-only">${name}</span></a>`;
  return html`<a class="skip-link" href="#main">${t('Skip to content', 'İçeriğe geç')}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${L.path}"><span class="brand-mark" aria-hidden="true">DÖ</span><span class="brand-name">Demiralp Öztürk</span></a>
    <nav class="site-nav" aria-label="${t('Sections', 'Bölümler')}">
      <ul>${nav.map(([hash, label]) => `<li><a href="${L.path}${hash}">${label}</a></li>`)}</ul>
    </nav>
    <div class="header-actions">
      <div class="lang-switch" role="group" aria-label="${t('Language', 'Dil')}">${langLink('en', 'EN', 'English')}${langLink('tr', 'TR', 'Türkçe')}</div>
      <button class="theme-toggle" type="button" data-theme-toggle aria-pressed="true" aria-label="${t('Dark theme', 'Koyu tema')}">${icon('moon', 'icon icon-moon')}${icon('sun', 'icon icon-sun')}</button>
    </div>
  </div>
</header>`;
}

export function footer(L) {
  const { t } = L;
  return html`<footer class="site-footer">
  <div class="wrap footer-inner">
    <p class="footer-copy">© 2026 Demiralp Öztürk</p>
    <p class="footer-note">${t(
      'Static HTML, CSS and a few lines of JavaScript. No cookies, no trackers.',
      'Statik HTML, CSS ve birkaç satır JavaScript. Çerez yok, takip yok.'
    )}</p>
    <ul class="footer-links">
      <li><a href="${LINKS.linkedin}" rel="me noopener">${icon('linkedin')}<span>LinkedIn</span></a></li>
      <li><a href="${LINKS.github}" rel="me noopener">${icon('github')}<span>GitHub</span></a></li>
      <li><a href="#top">${icon('arrowUp')}<span>${t('Back to top', 'Başa dön')}</span></a></li>
    </ul>
  </div>
</footer>`;
}

/** Full HTML document. `head` is extra markup for <head>, `body` the main content. */
export function page({ L, title, description, canonical, alternates = [], head = '', css, body, boot = '' }) {
  return html`<!doctype html>
<html lang="${L.code}" id="top">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
${alternates.map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}">\n`)}<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="#0a0c10">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
${head}<script>${THEME_BOOT}${boot}</script>
<style>${css}</style>
<script src="/assets/site.js" defer></script>
</head>
<body>
${header(L)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(L)}
</body>
</html>
`;
}
