// Tech stack, grouped. Same tools as the profile README.
import { html, icon } from '../lib.mjs';

export default function stack(L) {
  const { t } = L;
  const groups = [
    { icon: 'code', title: t('Languages', 'Diller'), items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'PHP', 'SQL', 'HTML', 'CSS'] },
    {
      icon: 'layout',
      title: t('Frameworks', 'Framework’ler'),
      items: ['NestJS', 'Next.js', 'React', 'Expo', '.NET', 'FastAPI', 'Qt', 'Node.js', 'Tailwind CSS', 'Prisma'],
    },
    { icon: 'database', title: t('Data', 'Veri'), items: ['PostgreSQL', 'SQL Server', 'MySQL', 'SQLite'] },
    { icon: 'server', title: t('Infrastructure', 'Altyapı'), items: ['Ubuntu', 'Nginx', 'PM2', 'GitHub Actions', 'Vercel'] },
    {
      icon: 'bot',
      title: t('Bots &amp; integrations', 'Botlar ve entegrasyonlar'),
      items: [t('Telegram bots', 'Telegram botları'), t('WhatsApp bots', 'WhatsApp botları'), 'OpenAI API', 'Whisper'],
    },
  ];
  return html`<section id="stack" class="section" aria-labelledby="stack-title">
  <div class="wrap">
    <header class="section-head">
      <p class="kicker">03 · ${t('Toolbox', 'Araç kutusu')}</p>
      <h2 id="stack-title">${t('Tech stack', 'Teknolojiler')}</h2>
      <p class="lead">${t(
        'The right tool for each layer, chosen by the person who will maintain it.',
        'Her katman için doğru araç; onu yıllarca yönetecek kişi tarafından seçilmiş.'
      )}</p>
    </header>
    <div class="stack-grid">
      ${groups.map(
        (g) => html`<div class="stack-group">
        <h3>${icon(g.icon)}${g.title}</h3>
        <ul class="chips">${g.items.map((x) => `<li>${x}</li>`)}</ul>
      </div>`
      )}
    </div>
  </div>
</section>`;
}
