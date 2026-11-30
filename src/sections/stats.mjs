// Stats strip under the hero.
import { html } from '../lib.mjs';

export default function stats(L) {
  const { t } = L;
  const items = [
    ['20+', t('production projects', 'canlıda çalışan proje')],
    ['4', t('platforms: web, desktop, mobile, server', 'platform: web, masaüstü, mobil, sunucu')],
    ['10+', t('corporate websites', 'kurumsal web sitesi')],
    ['1', t('engineer behind every layer', 'mühendis, her katmanda')],
  ];
  return html`<section class="stats" aria-label="${t('At a glance', 'Kısaca')}">
  <div class="wrap">
    <ul class="stats-grid">
      ${items.map(([n, label]) => `<li><strong class="stat-num">${n}</strong><span class="stat-label">${label}</span></li>`)}
    </ul>
  </div>
</section>`;
}
