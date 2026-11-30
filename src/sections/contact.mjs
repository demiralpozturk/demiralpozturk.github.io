// Contact: LinkedIn and GitHub only.
import { LINKS, html, icon } from '../lib.mjs';

export default function contact(L) {
  const { t } = L;
  return html`<section id="contact" class="section contact" aria-labelledby="contact-title">
  <div class="wrap">
    <div class="contact-card">
      <p class="kicker">04 · ${t('Contact', 'İletişim')}</p>
      <h2 id="contact-title">${t(
        'Have a system that should exist? <span class="grad">Let’s build it.</span>',
        'Olması gereken bir sistem mi var? <span class="grad">Birlikte kuralım.</span>'
      )}</h2>
      <p class="lead">${t(
        'The fastest way to reach me is a message on LinkedIn. Everything I publish lives on GitHub.',
        'Bana en hızlı LinkedIn’den mesajla ulaşırsınız. Yayımladığım her şey GitHub’da.'
      )}</p>
      <div class="cta-row contact-cta">
        <a class="btn btn-primary btn-lg" href="${LINKS.linkedin}" rel="me noopener">${icon('linkedin')}${t(
          'Message me on LinkedIn',
          'LinkedIn’den yazın'
        )}</a>
        <a class="btn btn-lg" href="${LINKS.github}" rel="me noopener">${icon('github')}${t('Follow on GitHub', 'GitHub’da takip edin')}</a>
      </div>
    </div>
  </div>
</section>`;
}
