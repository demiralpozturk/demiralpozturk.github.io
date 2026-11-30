// Featured open-source projects with screenshots, the awesome list, and the newest releases.
import { html, icon } from '../lib.mjs';

const GH = 'https://github.com/demiralpozturk/';
const SIZES = '(min-width: 1180px) 557px, (min-width: 860px) 46vw, 92vw';

export default function projects(L) {
  const { t } = L;

  const featured = [
    {
      slug: 'offline-pdf',
      name: 'OfflinePDF',
      kind: t('Windows app', 'Windows uygulaması'),
      body: t(
        'Free, open-source PDF toolkit for Windows with 15 tools: merge, split, compress, reorder, watermark, protect and more. 100% offline: your files never leave your computer.',
        'Windows için ücretsiz, açık kaynak PDF araç kutusu, 15 araç: birleştir, böl, sıkıştır, sırala, filigran ekle, şifrele ve fazlası. %100 çevrimdışı: dosyalarınız bilgisayarınızdan çıkmaz.'
      ),
      alt: t(
        'OfflinePDF home screen in dark theme with tools such as Merge PDF, Split PDF, Extract pages and Compress PDF',
        'OfflinePDF ana ekranı, koyu tema: PDF birleştirme, bölme, sayfa çıkarma ve sıkıştırma gibi araçlar'
      ),
      tags: ['Python', 'PySide6', 'CLI', 'MIT'],
      links: [
        { href: GH + 'offline-pdf/releases/latest', label: t('Download', 'İndir'), icon: 'download', primary: true },
        { href: GH + 'offline-pdf', label: t('Source', 'Kaynak kod'), icon: 'github' },
      ],
    },
    {
      slug: 'video-transkript',
      name: 'Video Transkript',
      kind: t('Windows app', 'Windows uygulaması'),
      body: t(
        'Desktop speech-to-text studio for Turkish (Whisper): batch transcription with live timestamps, TXT/SRT/VTT export, resume support. Runs locally.',
        'Türkçe için masaüstü sesten yazıya stüdyosu (Whisper): canlı zaman damgalarıyla toplu transkript, TXT/SRT/VTT çıktısı, kaldığı yerden devam. Tamamen yerelde çalışır.'
      ),
      alt: t(
        'Video Transkript transcribing a meeting recording, with live timestamped Turkish text, progress and speed',
        'Video Transkript bir toplantı kaydını yazıya döküyor: zaman damgalı canlı metin, ilerleme ve hız bilgisi'
      ),
      tags: ['Python', 'PySide6', 'faster-whisper'],
      links: [
        { href: GH + 'video-transkript/releases/latest', label: t('Download', 'İndir'), icon: 'download', primary: true },
        { href: GH + 'video-transkript', label: t('Source', 'Kaynak kod'), icon: 'github' },
      ],
    },
    {
      slug: 'resmi-gazete-takip',
      name: 'Resmî Gazete Takip',
      kind: t('Open data · live site', 'Açık veri · canlı site'),
      body: t(
        "Reads Turkey's Official Gazette every morning, tags every item by topic and publishes open JSON, RSS feeds (customs &amp; trade first) and a searchable live site.",
        "Resmî Gazete'yi her sabah okur, her maddeyi konusuna göre etiketler; açık JSON, RSS akışları (önce gümrük ve dış ticaret) ve aranabilir bir canlı site olarak yayımlar."
      ),
      alt: t(
        'Resmî Gazete Takip website: latest issue summary, customs and foreign-trade highlights, search and category filters',
        'Resmî Gazete Takip sitesi: son sayı özeti, öne çıkan gümrük ve dış ticaret maddeleri, arama ve kategori filtreleri'
      ),
      tags: ['Python', 'GitHub Actions', 'RSS', 'JSON', 'MIT'],
      links: [
        { href: 'https://demiralpozturk.github.io/resmi-gazete-takip/', label: t('Live site', 'Canlı site'), icon: 'globe', primary: true },
        { href: GH + 'resmi-gazete-takip', label: t('Source', 'Kaynak kod'), icon: 'github' },
      ],
    },
    {
      slug: 'market-scraper',
      name: 'Market Scraper',
      kind: t('Open data · live site', 'Açık veri · canlı site'),
      body: t(
        'Real in-store supermarket prices across Turkish chains such as Migros, A101, ŞOK, BİM, CarrefourSA and Hakmar, side by side with the cheapest highlighted. Updated automatically and published as open JSON.',
        'Migros, A101, ŞOK, BİM, CarrefourSA ve Hakmar gibi zincirlerin gerçek mağaza fiyatları yan yana, en ucuzu öne çıkarılmış. Otomatik güncellenir, açık JSON olarak yayımlanır.'
      ),
      alt: t(
        'Market price comparison page: the same products priced across supermarket chains, with the cheapest store highlighted',
        'Market fiyat karşılaştırma sayfası: aynı ürünün marketlerdeki fiyatları, en ucuz market vurgulanmış'
      ),
      tags: ['Python', 'GitHub Actions', 'JSON', 'MIT'],
      links: [
        { href: 'https://demiralpozturk.github.io/market-scraper/', label: t('Live site', 'Canlı site'), icon: 'globe', primary: true },
        { href: GH + 'market-scraper', label: t('Source', 'Kaynak kod'), icon: 'github' },
      ],
    },
  ];

  const awesomeTopics = t(
    ['Statistics', 'Economy &amp; finance', 'Energy', 'Legislation', 'Trade &amp; customs', 'Municipalities', 'Transport', 'Earthquake &amp; disaster', 'Weather', 'Health', 'Education', 'Elections', 'Maps &amp; geodata', 'Turkish NLP'],
    ['İstatistik', 'Ekonomi ve finans', 'Enerji', 'Mevzuat', 'Ticaret ve gümrük', 'Belediyeler', 'Ulaşım', 'Deprem ve afet', 'Hava durumu', 'Sağlık', 'Eğitim', 'Seçimler', 'Harita ve coğrafi veri', 'Türkçe NLP']
  );

  const fresh = [
    {
      repo: 'turkiye-mcp',
      body: t(
        'MCP server for Turkish public data: TCMB exchange rates, Resmî Gazete, market prices, public holidays, provinces/districts and TCKN/VKN/IBAN checksum validation for Claude, Cursor and other AI assistants.',
        'Türkiye kamu verisi için MCP sunucusu: TCMB döviz kurları, Resmî Gazete, market fiyatları, resmî tatiller, il/ilçe verisi ve TCKN/VKN/IBAN doğrulaması; Claude, Cursor ve diğer yapay zekâ asistanları için.'
      ),
      snippet: 'doviz_kurlari · resmi_gazete_ara · iban_dogrula',
      tags: ['TypeScript', 'Node.js', 'MCP'],
    },
    {
      repo: 'e-fatura-ubl-tr',
      body: t(
        "Python library and CLI to build Turkish e-Fatura / e-Arşiv invoices in UBL-TR 1.2 XML, validate them against GİB's official XSD and schematron rules, and render an HTML preview. Unofficial.",
        "Türk e-Fatura / e-Arşiv faturalarını UBL-TR 1.2 XML olarak üreten, GİB'in resmî XSD ve schematron kurallarıyla doğrulayan ve HTML önizlemesini çıkaran Python kütüphanesi ve CLI. Gayriresmî."
      ),
      snippet: 'efatura build | validate | preview',
      tags: ['Python', 'pydantic', 'lxml'],
    },
    {
      repo: 'cc-token-saver',
      body: t(
        'Claude Code plugin that cuts wasted tokens: blocks lockfile and bundle reads, stops repeat reads, condenses noisy build/test output and shows what a session costs. Unofficial, zero dependencies.',
        'Boşa giden token’ları azaltan Claude Code eklentisi: lockfile ve bundle okumalarını engeller, tekrar okumaları durdurur, gürültülü build/test çıktısını özetler ve oturum maliyetini gösterir. Gayriresmî, bağımlılıksız.'
      ),
      snippet: 'ctx 42% · $1.23 · saved ~24k',
      tags: ['Node.js', t('0 dependencies', '0 bağımlılık')],
    },
  ];

  const link = (l, name) =>
    `<a class="btn btn-sm${l.primary ? ' btn-primary' : ''}" href="${l.href}" rel="noopener">${icon(l.icon)}${l.label}<span class="sr-only">: ${name}</span></a>`;

  const card = (p) => html`<article class="proj" aria-labelledby="p-${p.slug}">
        <div class="proj-media">
          <img src="/assets/img/projects/${p.slug}-640.webp" srcset="/assets/img/projects/${p.slug}-640.webp 640w, /assets/img/projects/${p.slug}-1200.webp 1200w" sizes="${SIZES}" width="1200" height="750" loading="lazy" decoding="async" alt="${p.alt}">
        </div>
        <div class="proj-body">
          <p class="proj-kind">${p.kind}</p>
          <h3 id="p-${p.slug}">${p.name}</h3>
          <p class="proj-desc">${p.body}</p>
          <ul class="chips">${p.tags.map((x) => `<li>${x}</li>`)}</ul>
          <div class="proj-links">${p.links.map((l) => link(l, p.name))}</div>
        </div>
      </article>`;

  return html`<section id="projects" class="section" aria-labelledby="projects-title">
  <div class="wrap">
    <header class="section-head">
      <p class="kicker">02 · ${t('Open source', 'Açık kaynak')}</p>
      <h2 id="projects-title">${t('Open source, built like production', 'Açık kaynak, canlı sistem ciddiyetiyle')}</h2>
      <p class="lead">${t(
        'Tools and open data I build in public: real data, automated pipelines, proper releases. Free to use.',
        'Herkese açık geliştirdiğim araçlar ve açık veri: gerçek veri, otomatik iş akışları, düzgün sürümler. Ücretsiz.'
      )}</p>
    </header>
    <div class="proj-grid">
      ${featured.map(card)}
    </div>
    <article class="proj-wide" aria-labelledby="p-awesome">
      <div class="proj-wide-text">
        <p class="proj-kind">${t('Curated list · CC0', 'Derlenmiş liste · CC0')}</p>
        <h3 id="p-awesome">Awesome Türkiye Açık Veri</h3>
        <p class="proj-desc">${t(
          "Open data sources, public APIs and datasets about Türkiye, for developers. Every link was checked for status and content before it was added.",
          'Geliştiriciler için Türkiye’nin açık veri kaynakları, kamu API’leri ve veri setleri. Her bağlantı eklenmeden önce kontrol edildi.'
        )}</p>
        <div class="proj-links">${link({ href: GH + 'awesome-turkiye-acik-veri', label: t('Browse the list', 'Listeye göz at'), icon: 'github', primary: true }, 'Awesome Türkiye Açık Veri')}</div>
      </div>
      <ul class="chips topic-cloud" aria-label="${t('Topics covered', 'Kapsanan konular')}">${awesomeTopics.map((x) => `<li>${x}</li>`)}</ul>
    </article>
    <div class="fresh">
      <h3 class="fresh-title">${t('Just released', 'Yeni yayımlananlar')}</h3>
      <ul class="fresh-grid">
        ${fresh.map(
          (f) => html`<li class="fresh-card">
          <div class="fresh-top"><h4>${f.repo}</h4><span class="badge">${t('New', 'Yeni')}</span></div>
          <p class="fresh-snippet"><span aria-hidden="true">$ </span><code>${f.snippet}</code></p>
          <p class="proj-desc">${f.body}</p>
          <ul class="chips">${f.tags.map((x) => `<li>${x}</li>`)}</ul>
          <a class="fresh-link" href="${GH + f.repo}" rel="noopener">${icon('github')}<span>${t('View on GitHub', 'GitHub’da incele')}<span class="sr-only">: ${f.repo}</span></span>${icon('arrowUpRight')}</a>
        </li>`
        )}
      </ul>
    </div>
  </div>
</section>`;
}
