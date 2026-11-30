// Page-level metadata (title, description, canonical, hreflang) and the 404 page.
import { LANGS, LANG_BOOT, SITE, html, lang, page } from './lib.mjs';

export function headMeta(L) {
  const { t } = L;
  const title = t('Demiralp Öztürk · Full-Stack Software Engineer', 'Demiralp Öztürk · Full-Stack Yazılım Mühendisi');
  const description = t(
    'Full-stack software engineer in İstanbul. The one-person engineering department behind CRMs, finance and approval systems, ERP integrations, bots, desktop, mobile and web systems running in production.',
    "İstanbul'da full-stack yazılım mühendisi. Canlıda çalışan CRM, finans ve onay sistemleri, ERP entegrasyonları, botlar, masaüstü, mobil ve web sistemlerinin arkasındaki tek kişilik yazılım departmanı."
  );
  const url = SITE + L.path;
  return {
    title,
    description,
    canonical: url,
    alternates: [
      ['en', SITE + LANGS.en.path],
      ['tr', SITE + LANGS.tr.path],
      ['x-default', SITE + LANGS.en.path],
    ],
    head: '',
    boot: L.code === 'en' ? LANG_BOOT : '',
  };
}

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
