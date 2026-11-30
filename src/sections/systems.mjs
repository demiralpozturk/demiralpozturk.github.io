// "What I’ve built and run in production", grouped by area. Copy follows the GitHub profile README.
import { html, icon } from '../lib.mjs';

export default function systems(L) {
  const { t } = L;
  const groups = [
    {
      title: t('Business systems', 'İş sistemleri'),
      note: t('The tools the company runs its day on.', 'Şirketin gününü üzerinde geçirdiği araçlar.'),
      items: [
        {
          icon: 'chart',
          title: t('CRM &amp; Sales', 'CRM ve Satış'),
          body: t(
            'Business-development CRM where every call and company meeting is logged, tracked and followed up: call records, meeting notes, target-company pipelines, tags, reminders, calendar, Outlook integration, company &amp; contact finder, PDF reporting.',
            'Her aramanın ve firma görüşmesinin kaydedildiği, takip edildiği iş geliştirme CRM’i: arama kayıtları, görüşme notları, hedef firma listeleri, etiketler, hatırlatmalar, takvim, Outlook entegrasyonu, firma ve kişi bulucu, PDF raporlama.'
          ),
          meta: t('shared server · whole sales team', 'ortak sunucu · tüm satış ekibi'),
        },
        {
          icon: 'shield',
          title: t('CRM &amp; Audit Platform', 'CRM ve Denetim Platformu'),
          body: t(
            'Multi-module platform: customers, appointments, assets, office leases, reporting, e-mail OTP two-factor login, role-based access and full audit trail.',
            'Çok modüllü platform: müşteriler, randevular, demirbaşlar, ofis kiraları, raporlama, e-posta OTP ile iki adımlı giriş, rol bazlı yetkilendirme ve eksiksiz denetim izi.'
          ),
          meta: 'NestJS · Next.js · 2FA',
        },
        {
          icon: 'banknote',
          title: t('Finance &amp; Treasury', 'Finans ve Hazine'),
          body: t(
            'Payment-instruction and approval system with four-eyes control, CFO thresholds, loans, guarantees, rent, tax and cash-flow tracking. Every action audited, nothing deleted.',
            'Dört göz kontrollü ödeme talimatı ve onay sistemi: CFO onay limitleri, kredi, teminat, kira, vergi ve nakit akışı takibi. Her işlem denetim izinde, hiçbir kayıt silinmez.'
          ),
          meta: t('four-eyes · full audit trail', 'dört göz · tam denetim izi'),
        },
      ],
    },
    {
      title: t('Integration &amp; automation', 'Entegrasyon ve otomasyon'),
      note: t('The glue that makes the systems talk to each other.', 'Sistemleri birbiriyle konuşturan katman.'),
      items: [
        {
          icon: 'link',
          title: t('Enterprise Integrations', 'Kurumsal Entegrasyonlar'),
          body: t(
            'Customs ERP integrations over MSSQL, scheduled reporting engines that e-mail operations and management automatically, time-attendance (turnstile) system integrations.',
            'MSSQL üzerinden gümrük ERP entegrasyonları, operasyona ve yönetime otomatik e-posta gönderen zamanlanmış raporlama motorları, personel devam (turnike) sistemi entegrasyonları.'
          ),
          meta: t('MSSQL · scheduled reports', 'MSSQL · zamanlanmış raporlar'),
        },
        {
          icon: 'bot',
          title: t('Bots &amp; Automation', 'Botlar ve Otomasyon'),
          body: t(
            'Telegram &amp; WhatsApp bots, e-mail automation, price and government-gazette scrapers running on schedules.',
            'Telegram ve WhatsApp botları, e-posta otomasyonu, zamanlanmış çalışan fiyat ve Resmî Gazete toplayıcıları.'
          ),
          meta: 'Telegram · WhatsApp · e-mail',
        },
        {
          icon: 'sparkles',
          title: t('AI Integrations', 'Yapay Zekâ Entegrasyonları'),
          body: t(
            'LLM assistants inside the CRM, Whisper speech-to-text, AI image generation and AI-assisted customs tariff (HS code) classification.',
            'CRM içinde LLM asistanları, Whisper ile sesten yazıya, yapay zekâ ile görsel üretimi ve yapay zekâ destekli gümrük tarife (GTİP) sınıflandırması.'
          ),
          meta: 'LLM · Whisper · HS code',
        },
      ],
    },
    {
      title: t('Every platform', 'Her platform'),
      note: t('Web, desktop and mobile, shipped and maintained.', 'Web, masaüstü ve mobil; yayında ve bakımda.'),
      items: [
        {
          icon: 'layout',
          title: 'Web',
          body: t(
            '10+ corporate websites, admin panels and CMS, a Next.js news portal, SaaS-style tools (CV builder, invoice generator, file converter).',
            '10+ kurumsal web sitesi, yönetim panelleri ve CMS, Next.js haber portalı, SaaS tarzı araçlar (CV oluşturucu, fatura oluşturucu, dosya dönüştürücü).'
          ),
          meta: t('10+ sites · Next.js · CMS', '10+ site · Next.js · CMS'),
        },
        {
          icon: 'monitor',
          title: t('Desktop', 'Masaüstü'),
          body: t(
            'C# and Python/Qt desktop applications with installers, auto-update and online licensing: a 34-tool document &amp; PDF suite, a speech-to-text studio, the sales CRM client.',
            'Kurulum paketi, otomatik güncelleme ve çevrimiçi lisanslamayla C# ve Python/Qt masaüstü uygulamaları: 34 araçlı belge ve PDF paketi, sesten yazıya stüdyosu, satış CRM istemcisi.'
          ),
          meta: t('installers · auto-update · licensing', 'kurulum · otomatik güncelleme · lisans'),
        },
        {
          icon: 'phone',
          title: t('Mobile', 'Mobil'),
          body: t(
            'Field check-in app for iOS &amp; Android with GPS geofencing, a live backend and an admin panel with maps.',
            'iOS ve Android için saha check-in uygulaması: GPS ile konum doğrulama (geofencing), canlı backend ve haritalı yönetim paneli.'
          ),
          meta: 'Expo · iOS · Android',
        },
      ],
    },
  ];
  const infra = [
    'Ubuntu',
    'Nginx',
    'PM2',
    'PostgreSQL',
    'MySQL',
    'TLS',
    t('OTP 2FA', 'OTP ile 2FA'),
    t('RSA-signed licensing', 'RSA imzalı lisanslama'),
    t('secret hygiene', 'gizli anahtar hijyeni'),
  ];

  const card = (it) => html`<li class="sys-card">
          <span class="sys-icon">${icon(it.icon)}</span>
          <h4>${it.title}</h4>
          <p>${it.body}</p>
          <p class="sys-meta">${it.meta}</p>
        </li>`;

  return html`<section id="systems" class="section" aria-labelledby="systems-title">
  <div class="wrap">
    <header class="section-head">
      <p class="kicker">01 · ${t('In production', 'Canlıda')}</p>
      <h2 id="systems-title">${t("What I’ve built and run in production", 'Kurduğum ve canlıda yönettiğim sistemler')}</h2>
      <p class="lead">${t(
        "I don’t hand off. I take a problem from a conversation in the hallway to a system in production that people depend on every day.",
        'İşi yarıda devretmem. Bir problemi koridordaki bir sohbetten alır, insanların her gün güvendiği, canlıda çalışan bir sisteme dönüştürürüm.'
      )}</p>
    </header>
    ${groups.map(
      (g) => html`<div class="sys-group">
      <div class="sys-group-head">
        <h3>${g.title}</h3>
        <p>${g.note}</p>
      </div>
      <ul class="sys-grid">
        ${g.items.map(card)}
      </ul>
    </div>`
    )}
    <div class="sys-group">
      <div class="sys-group-head">
        <h3>${t('Infrastructure &amp; security', 'Altyapı ve güvenlik')}</h3>
        <p>${t('Underneath all of it, also mine.', 'Hepsinin altında; o da bende.')}</p>
      </div>
      <div class="sys-infra">
        <span class="sys-icon">${icon('server')}</span>
        <div>
          <h4>${t('Servers, data and security', 'Sunucu, veri ve güvenlik')}</h4>
          <ul class="chips">${infra.map((x) => `<li>${x}</li>`)}</ul>
        </div>
      </div>
    </div>
  </div>
</section>`;
}
