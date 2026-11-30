// Hero: name, title, one-line pitch, calls to action and the "whole stack, one owner" panel.
import { LINKS, html, icon } from '../lib.mjs';

export default function hero(L) {
  const { t } = L;
  const layers = [
    [t('infra', 'altyapı'), 'Ubuntu · Nginx · PM2 · TLS'],
    [t('data', 'veri'), 'PostgreSQL · SQL Server · MySQL'],
    ['backend', 'NestJS · FastAPI · .NET · Node.js'],
    ['web', 'Next.js · React · PHP'],
    [t('desktop', 'masaüstü'), 'C# · Python/Qt'],
    [t('mobile', 'mobil'), 'Expo · iOS · Android'],
    [t('bots', 'botlar'), 'Telegram · WhatsApp · e-mail'],
  ];
  return html`<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span class="pulse" aria-hidden="true"></span>${t(
        'Full-Stack Software Engineer · İstanbul',
        'Full-Stack Yazılım Mühendisi · İstanbul'
      )}</p>
      <h1 id="hero-title" class="hero-name">Demiralp Öztürk</h1>
      <p class="hero-pitch">${t(
        'One-person engineering department. <span class="grad">From idea to production, end to end.</span>',
        'Tek kişilik yazılım departmanı. <span class="grad">Fikirden canlıya, uçtan uca.</span>'
      )}</p>
      <p class="hero-sub">${t(
        'Every system <strong>Aslan Group</strong>, a group of customs, logistics and foreign-trade companies, runs on: I designed, built, deployed and maintain it myself. Servers, databases, backends, web portals, desktop tools, the mobile app and the bots that tie them together.',
        "Gümrük, lojistik ve dış ticaret alanında faaliyet gösteren <strong>Aslan Group</strong>'un üzerinde çalıştığı her sistemi ben tasarladım, yazdım, canlıya aldım ve yönetiyorum: sunucular, veritabanları, backend'ler, web portalları, masaüstü uygulamalar, mobil uygulama ve hepsini birbirine bağlayan botlar."
      )}</p>
      <div class="cta-row hero-cta">
        <a class="btn btn-primary" href="#projects">${t('See projects', 'Projeleri gör')}${icon('arrowDown')}</a>
        <a class="btn" href="${LINKS.linkedin}" rel="me noopener">${icon('linkedin')}LinkedIn</a>
        <a class="btn" href="${LINKS.github}" rel="me noopener">${icon('github')}GitHub</a>
      </div>
    </div>
    <figure class="stack-card">
      <div class="stack-bar" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span><span class="stack-file">~/stack.yml</span></div>
      <ul class="stack-rows">
        ${layers.map(
          ([layer, tech]) =>
            `<li><span class="layer">${layer}</span><span class="tech">${tech}</span><span class="state">${t('live', 'canlı')}</span></li>`
        )}
      </ul>
      <figcaption class="stack-foot"><span>${t('team', 'ekip')}: <b>${t('1 engineer', '1 mühendis')}</b></span><span>${t(
        'handoffs',
        'devir'
      )}: <b>0</b></span></figcaption>
    </figure>
  </div>
</section>`;
}
