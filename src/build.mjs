import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { author, menu, sections, pathways, resources, policies } from "./content/site.mjs";
import { articles } from "./content/articles.mjs";
import { covers } from "./content/covers.mjs";
import { pillars } from "./content/pillars.mjs";
import { clusters } from "./content/clusters.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const site = "https://seorankguru.com";
const updated = "2026-12-14";

const hubs = [];
sections.forEach((section) => {
  hubs.push({ ...section, path: section.href, parent: null, group: section.label, guide: pillars[section.id] || null });
  section.children.forEach((child) => {
    hubs.push({
      ...child,
      path: section.href + child.slug + "/",
      parent: section,
      group: section.label,
      sectionId: section.id,
      guide: clusters[`${section.id}/${child.slug}`] || null
    });
  });
});

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  }[char]));
}

function formatDate(iso) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  }).format(new Date(iso));
}

function words(html) {
  return String(html).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

function readingTime(html) {
  return Math.max(1, Math.round(words(html) / 220));
}

function slugify(text) {
  return text.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function withToc(html) {
  const items = [];
  const next = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const label = inner.replace(/<[^>]+>/g, "");
    const id = slugify(label);
    items.push({ id, label });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: next, items };
}

function articleCount(sectionId) {
  return articles.filter((article) => article.section === sectionId || article.tags.includes(sectionId)).length;
}

function articlesFor(path) {
  return articles.filter((article) => article.hub === path || article.sectionHub === path);
}

function write(rel, html) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function jsonLd(graph) {
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
}

function org() {
  return {
    "@type": "Organization",
    "@id": `${site}/#organization`,
    name: "SEO Rank Guru",
    url: `${site}/`,
    email: author.email,
    description: "Practical knowledge for SEO, AI search, blogging, and digital growth.",
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    sameAs: author.sameAs
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${site}/#website`,
    url: `${site}/`,
    name: "SEO Rank Guru",
    description: "Learn. Optimize. Rank. Grow.",
    publisher: { "@id": `${site}/#organization` },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: `${site}/search/?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

function crumbs(items) {
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((item, index) => `<li>${index < items.length - 1 ? `<a href="${item.href}">${esc(item.name)}</a>` : esc(item.name)}</li>`).join("")}</ol></nav>`;
  const data = {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: site + item.href
    }))
  };
  return { html, data };
}

function icon(name) {
  const paths = {
    search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${paths[name] || ""}</svg>`;
}

function mark() {
  return `<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#14532d"/><rect x="7" y="18" width="4" height="7" fill="#86efac"/><rect x="13" y="13" width="4" height="12" fill="#4ade80"/><rect x="19" y="8" width="4" height="17" fill="#fff"/></svg>`;
}

function newsletterForm(id, compact) {
  return `<form class="form" action="https://formsubmit.co/${author.formSubmitEmail}" method="post" data-validate data-success-title="Thanks for subscribing." data-success-body="Occasional practical notes on search and content. You can stay on this page.">
    <input type="hidden" name="_subject" value="SEO Rank Guru newsletter">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_captcha" value="false">
    <div class="hp" aria-hidden="true"><label>Company<input name="_honey" tabindex="-1" autocomplete="off"></label></div>
    ${compact ? "" : `<label for="${id}">Email address</label>`}
    <div class="form-row">
      <input id="${id}" name="email" type="email" required autocomplete="email" placeholder="you@email.com" aria-label="Email address">
      <button class="btn ${compact ? "btn-primary" : "btn-light"}" type="submit">Subscribe</button>
    </div>
    <p class="form-error" data-form-error role="alert"></p>
    <p class="fine">Occasional practical notes. No ranking guarantees. You can unsubscribe from any email.</p>
  </form>`;
}

function header(current) {
  const desktop = menu.map((item) => {
    const active = item.href === "/" ? current === "/" : current.startsWith(item.href);
    const mega = item.columns ? `<div class="mega"><div class="mega-grid"><div class="mega-intro"><h2>${esc(item.label)}</h2><p>${esc(item.blurb)}</p><a class="mega-link" href="${item.href}">Explore ${esc(item.label)}</a></div>${item.columns.map((col) => `<div><h3>${esc(col.title)}</h3>${col.links.map((link) => `<a class="mega-link" href="${link.href}">${esc(link.label)}</a>`).join("")}</div>`).join("")}</div></div>` : "";
    return `<div class="nav-item${active ? " is-active" : ""}"><a href="${item.href}"${current === item.href ? " aria-current=\"page\"" : ""}>${esc(item.label)}</a>${mega}</div>`;
  }).join("");

  const mobile = menu.map((item) => {
    if (!item.columns) return `<a class="mobile-home" href="${item.href}">${esc(item.label)}</a>`;
    const links = item.columns.flatMap((col) => col.links).map((link) => `<a href="${link.href}">${esc(link.label)}</a>`).join("");
    return `<details><summary>${esc(item.label)}</summary><a href="${item.href}">Overview</a>${links}</details>`;
  }).join("");

  return `<a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-bar">
      <a class="logo" href="/">${mark()}<span>SEO Rank <em>Guru</em></span></a>
      <nav class="primary-nav" aria-label="Primary">${desktop}</nav>
      <div class="header-actions">
        <button class="icon-btn" type="button" data-search-open aria-label="Search">${icon("search")}</button>
        <a class="btn btn-primary btn-small btn-subscribe" href="/newsletter/">Subscribe</a>
        <button class="icon-btn menu-toggle" type="button" data-menu aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">${icon("menu")}</button>
      </div>
    </div>
    <nav id="mobile-nav" class="mobile-drawer" data-drawer hidden aria-label="Mobile">${mobile}</nav>
  </header>
  <div class="search-dialog" data-search-dialog hidden>
    <div class="search-panel" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <h2 id="search-title">Search guides</h2>
      <form action="/search/" method="get" role="search">
        <input data-search-input name="q" type="search" placeholder="Search articles, hubs, and resources" aria-label="Search">
      </form>
      <ul class="suggest" data-suggest></ul>
      <div class="chips">
        ${["SEO", "AEO", "GEO", "WordPress", "hosting", "affiliate marketing", "keyword research"].map((term) => `<a href="/search/?q=${encodeURIComponent(term)}">${esc(term)}</a>`).join("")}
      </div>
      <p class="fine"><button class="btn btn-secondary btn-small" type="button" data-search-close>Close</button></p>
    </div>
  </div>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="wrap foot-grid">
      <div class="foot-brand">
        <a class="logo" href="/">${mark()}<span>SEO Rank <em>Guru</em></span></a>
        <p>Practical knowledge for SEO, AI search, blogging, and digital growth. Published from Dhaka for readers everywhere.</p>
        <p class="fine">${esc(author.location)}<br><a href="mailto:${author.email}">${author.email}</a></p>
      </div>
      <div><h2>Learn</h2><ul><li><a href="/seo/">SEO</a></li><li><a href="/ai-search/">AI &amp; Search</a></li><li><a href="/blogging/">Blogging</a></li><li><a href="/web/">WordPress &amp; hosting</a></li><li><a href="/marketing/">Digital marketing</a></li></ul></div>
      <div><h2>Library</h2><ul><li><a href="/blog/">All articles</a></li><li><a href="/categories/">Categories</a></li><li><a href="/resources/">Free resources</a></li><li><a href="/tools/">Tools</a></li><li><a href="/newsletter/">Newsletter</a></li></ul></div>
      <div><h2>About</h2><ul><li><a href="/about/">About</a></li><li><a href="${author.url}">${esc(author.name)}</a></li><li><a href="/contact/">Contact</a></li><li><a href="/editorial-policy/">Editorial policy</a></li><li><a href="https://www.facebook.com/seorankguru" rel="noopener noreferrer">Facebook</a></li><li><a href="https://www.linkedin.com/company/seo-rank-guru-official/" rel="noopener noreferrer">LinkedIn</a></li></ul></div>
    </div>
    <div class="wrap legal">
      <span>© ${new Date().getUTCFullYear()} SEO Rank Guru</span>
      <a href="/privacy/">Privacy</a>
      <a href="/terms/">Terms</a>
      <a href="/affiliate-disclosure/">Affiliate disclosure</a>
      <a href="/editorial-policy/">Editorial policy</a>
      <a href="/fact-checking/">Fact-checking</a>
      <a href="/corrections/">Corrections</a>
      <a href="/content-updates/">Content updates</a>
    </div>
  </footer>
  <script src="/js/site.js?v=7" defer></script>`;
}

function layout({ title, description, path, body, graph, robots, current, image, imageAlt, ogType }) {
  const canonical = site + path;
  const fullTitle = path === "/" ? title : `${title} | SEO Rank Guru`;
  const ogImage = image ? `${site}${image}` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${esc(robots || "noindex, nofollow")}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="${esc(ogType || "website")}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="en_US">
  <meta property="og:site_name" content="SEO Rank Guru">${ogImage ? `
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="${esc(imageAlt || fullTitle)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="675">` : ""}
  <meta name="twitter:card" content="${ogImage ? "summary_large_image" : "summary"}">${ogImage ? `
  <meta name="twitter:image" content="${ogImage}">
  <meta name="twitter:image:alt" content="${esc(imageAlt || fullTitle)}">` : ""}
  <meta name="theme-color" content="#15803d">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/site.css?v=8">
  <link rel="alternate" type="application/rss+xml" title="SEO Rank Guru" href="${site}/rss.xml">
  ${jsonLd(graph)}
</head>
<body>
  ${header(current || path)}
  <main id="main">${body}</main>
  ${footer()}
</body>
</html>`;
}

function storyCard(article, lead) {
  return `<a class="story${lead ? " story-lead" : ""}" href="${article.url}">
    <div class="story-fig">
      <img src="${article.coverSrc}" alt="${esc(article.coverAlt)}" width="1200" height="675" loading="${lead ? "eager" : "lazy"}" decoding="async">
      <span>${esc(article.category)}</span>
    </div>
    <div class="story-body">
      <h3>${esc(article.title)}</h3>
      <p>${esc(article.excerpt)}</p>
      <p class="meta-line">${esc(author.shortName)} · ${formatDate(article.updated)} · ${article.minutes} min read</p>
    </div>
  </a>`;
}

function home() {
  const featured = articles.filter((article) => article.featured).sort((a, b) => a.featured - b.featured);
  const lead = featured[0];
  const rest = featured.slice(1, 4);
  const ai = articles.filter((article) => article.tags.includes("ai")).slice(0, 3);
  const cats = [
    ["seo", "Search Engine Optimization", "How search works, from technical foundations to links and keywords.", "/seo/"],
    ["ai-search", "AI & Search Optimization", "How AI answers use indexed pages, and what AEO and GEO actually mean.", "/ai-search/"],
    ["blogging", "Blogging & Affiliate Marketing", "Start a site, plan content, and write about products honestly.", "/blogging/"],
    ["web", "WordPress & Web Hosting", "Choose hosting, set up WordPress, and keep a site fast and maintainable.", "/web/"],
    ["marketing", "Digital Marketing", "Ads, email, social, analytics, and offers that can be measured.", "/marketing/"],
    ["tools", "AI Tools & Automation", "A clear way to use ChatGPT, Claude, Gemini, and related workflows.", "/tools/"]
  ];
  const body = `
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <p class="kicker">Learn. Optimize. Rank. Grow.</p>
      <h1>Master SEO, AI Search &amp; Digital Marketing.</h1>
      <p class="lede">Learn practical strategies to build websites, grow organic traffic, improve search visibility, and turn your digital skills into real opportunities.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/seo/fundamentals/">Explore Learning Guides</a>
        <a class="btn btn-secondary" href="/seo/">Explore SEO Resources</a>
      </div>
      <p class="hero-meta"><span>${articles.length} guides</span><span>English</span><span>Dhaka · Global readers</span></p>
    </div>
    <div class="hero-panel" aria-hidden="true">
      <svg viewBox="0 0 520 420" xmlns="http://www.w3.org/2000/svg">
        <rect width="520" height="420" fill="#F8FAFC"/>
        <rect x="28" y="28" width="250" height="300" fill="#fff" stroke="#E2E8F0"/>
        <rect x="28" y="28" width="250" height="36" fill="#14532d"/>
        <circle cx="48" cy="46" r="4" fill="#16A34A"/>
        <rect x="64" y="42" width="90" height="8" fill="#334155"/>
        <rect x="46" y="86" width="150" height="10" fill="#111827"/>
        <rect x="46" y="106" width="200" height="6" fill="#CBD5E1"/>
        <rect x="46" y="128" width="210" height="28" fill="#F0FDF4" stroke="#15803D"/>
        <rect x="56" y="138" width="120" height="8" fill="#15803D"/>
        <rect x="46" y="172" width="190" height="8" fill="#111827"/>
        <rect x="46" y="188" width="160" height="6" fill="#CBD5E1"/>
        <rect x="46" y="214" width="170" height="8" fill="#111827"/>
        <rect x="46" y="230" width="140" height="6" fill="#CBD5E1"/>
        <rect x="46" y="256" width="180" height="8" fill="#111827"/>
        <rect x="46" y="272" width="120" height="6" fill="#CBD5E1"/>
        <text x="300" y="58" fill="#64748B" font-family="Manrope,sans-serif" font-size="13" font-weight="700">SEARCH STUDY</text>
        <rect x="300" y="78" width="190" height="78" fill="#fff" stroke="#E2E8F0"/>
        <text x="316" y="108" fill="#111827" font-family="Manrope,sans-serif" font-size="15" font-weight="700">Intent</text>
        <text x="316" y="130" fill="#64748B" font-family="Manrope,sans-serif" font-size="12">Question, page, answer</text>
        <rect x="300" y="170" width="190" height="78" fill="#fff" stroke="#E2E8F0"/>
        <text x="316" y="200" fill="#111827" font-family="Manrope,sans-serif" font-size="15" font-weight="700">Index</text>
        <text x="316" y="222" fill="#64748B" font-family="Manrope,sans-serif" font-size="12">Crawlable, cited, current</text>
        <polyline points="312,340 350,318 390,326 430,286 470,268" fill="none" stroke="#16A34A" stroke-width="3"/>
        <line x1="300" y1="360" x2="490" y2="360" stroke="#E2E8F0"/>
      </svg>
    </div>
  </div></section>
  <section class="section" style="padding-top:1rem">
    <div class="wrap">
      <div class="section-head"><div><p class="kicker">Library</p><h2>Featured learning categories</h2></div><a href="/categories/">All categories</a></div>
      <div class="cat-list">
        ${cats.map((cat, index) => `<a class="cat-item" href="${cat[3]}"><span class="cat-no">0${index + 1}</span><span><h3>${cat[1]}</h3><p>${cat[2]}</p></span><span class="cat-count">${articleCount(cat[0])} ${articleCount(cat[0]) === 1 ? "guide" : "guides"}</span></a>`).join("")}
      </div>
    </div>
  </section>
  <section class="section soft">
    <div class="wrap">
      <div class="section-head"><div><p class="kicker">Begin here</p><h2>Start your digital growth journey</h2></div></div>
      <div class="path-grid">
        ${pathways.map((item, index) => `<a class="path" href="${item.href}"><span>0${index + 1}</span><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></a>`).join("")}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <div class="section-head"><div><p class="kicker">Selected reading</p><h2>Featured articles</h2></div><a href="/blog/">View all articles</a></div>
      <div class="story-grid">${storyCard(lead, true)}<div class="story-side">${rest.map((article) => storyCard(article)).join("")}</div></div>
    </div>
  </section>
  <section class="section soft">
    <div class="wrap know-grid">
      <div>
        <p class="kicker">SEO &amp; AI search</p>
        <h2>Search now includes answers, not only blue links.</h2>
        <p>Traditional SEO still decides whether a page can be crawled, indexed, and ranked. Google’s own guidance is that generative features on Search use those same ranking systems. Terms such as AEO and GEO describe how people package that work. They are not a promise that an article will be quoted.</p>
        <p><a class="btn btn-primary" href="/ai-search/">Explore SEO &amp; AI Search Guides</a></p>
      </div>
      <ul class="topic-list">
        ${[["Traditional SEO", "/seo/fundamentals/"], ["Technical SEO", "/seo/technical-seo/"], ["Search intent", "/seo/keyword-research/"], ["Answer engine optimization", "/ai-search/aeo/"], ["Generative engine optimization", "/ai-search/geo/"], ["Google AI Overviews", "/ai-search/google-ai-overviews/"], ["ChatGPT and AI search", "/ai-search/chatgpt-search/"], ["Entities and clarity", "/ai-search/optimization/"], ["Structured data", "/seo/technical-seo/"], ["Topical authority", "/blogging/content-strategy/"]].map(([label, href]) => `<li><a href="${href}">${label}<span>Guide</span></a></li>`).join("")}
      </ul>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <p class="kicker">Blogging &amp; online business</p>
      <h2>Build a website. Create content. Grow your business.</h2>
      <p class="lede">A useful site starts with a subject you can explain, a platform you can maintain, and pages that answer real questions. Income can follow. It is not the first step, and it is never guaranteed.</p>
      <div class="guide-cols">
        ${[["Starting a blog", "Purpose, setup, and the first posts worth publishing.", "/blogging/start-a-blog/"], ["Choosing a niche", "A subject with an audience, not a promise of profit.", "/blogging/niche-research/"], ["Domain and hosting", "What to compare before you pay a renewal price.", "/web/hosting/"], ["WordPress setup", "Permalinks, HTTPS, and a calm first configuration.", "/web/wordpress/"], ["Content planning", "Clusters, briefs, and a pace you can keep.", "/blogging/content-strategy/"], ["Affiliate marketing", "Recommendations with disclosure and real criteria.", "/blogging/affiliate-marketing/"], ["Monetization", "Ads, products, services, and affiliates — after the site is useful.", "/blogging/monetization/"], ["Passive income", "Assets that need maintenance are not automatic money.", "/blogging/monetization/"]].map(([title, text, href]) => `<article><h3><a href="${href}">${title}</a></h3><p>${text}</p></article>`).join("")}
      </div>
    </div>
  </section>
  <section class="section soft">
    <div class="wrap">
      <p class="kicker">Web hosting &amp; WordPress</p>
      <h2>Choose infrastructure you can explain.</h2>
      <p class="lede">Hosting comparisons on this site describe types of hosting and the questions to ask. They do not invent star ratings. If a future review uses an affiliate link, that page will say so beside the link.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Type</th><th>Fits when</th><th>Watch for</th></tr></thead>
        <tbody>
          <tr><td>Shared hosting</td><td>A first small site with modest traffic.</td><td>Renewal price, backups, and support hours.</td></tr>
          <tr><td>Managed WordPress</td><td>You want updates and caching handled for you.</td><td>Plugin limits and the cost of staging.</td></tr>
          <tr><td>VPS</td><td>You can manage a server or pay someone who can.</td><td>Security patches are now your problem.</td></tr>
          <tr><td>Cloud hosting</td><td>Traffic varies and you need room to scale.</td><td>Bills that rise with usage.</td></tr>
        </tbody>
      </table></div>
      <p><a href="/web/hosting/">Hosting guides</a> · <a href="/web/hosting-comparisons/">How to compare hosts</a> · <a href="/web/wordpress/">WordPress tutorials</a> · <a href="/web/performance/">Speed</a> · <a href="/web/security/">Security</a></p>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <div class="section-head"><div><p class="kicker">Tools</p><h2>Latest AI tools &amp; resources</h2></div><a href="/tools/">Tool guides</a></div>
      <div class="story-grid cols-3">${ai.map((article) => storyCard(article)).join("")}</div>
      <p class="fine">ChatGPT, Claude, and Gemini are named because readers ask about them. These notes describe how to use a drafting tool with a human edit. They are not paid rankings.</p>
    </div>
  </section>
  <section class="section soft">
    <div class="wrap author-grid">
      <div class="monogram" aria-hidden="true">MS</div>
      <div>
        <p class="kicker">Author</p>
        <h2>Learn from practical experience.</h2>
        <p>${esc(author.summary)}</p>
        <p><a class="btn btn-primary" href="${author.url}">Read my story</a></p>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <div class="section-head"><div><p class="kicker">Free resources</p><h2>Checklists and templates you can use today.</h2></div><a href="/resources/">Resource library</a></div>
      <div class="res-grid">
        ${resources.map((item) => `<a class="res-item" href="${item.path}"><span class="res-type">${esc(item.type)}</span><h3>${esc(item.title)}</h3><span aria-hidden="true">→</span></a>`).join("")}
      </div>
      <p class="fine">These resources are pages you can print or copy. Downloadable files will be added only when a real file is published.</p>
    </div>
  </section>
  <section class="section navy-band newsletter-band">
    <div class="wrap news-grid">
      <div>
        <p class="kicker" style="color:#bbf7d0">Newsletter</p>
        <h2>Grow your digital knowledge.</h2>
        <p>Get practical SEO tips, AI updates, blogging strategies, and useful digital marketing resources delivered to your inbox.</p>
      </div>
      ${newsletterForm("home-email")}
    </div>
  </section>`;

  write("index.html", layout({
    title: "SEO Rank Guru | Learn SEO, AI Search & Digital Marketing",
    description: "Practical knowledge for SEO, AI search, blogging, WordPress, and digital growth. Learn. Optimize. Rank. Grow.",
    path: "/",
    body,
    graph: [org(), websiteNode(), { "@type": "WebPage", "@id": `${site}/#webpage`, url: `${site}/`, name: "SEO Rank Guru", isPartOf: { "@id": `${site}/#website` }, about: { "@id": `${site}/#organization` } }]
  }));
}

function rich(text) {
  return String(text ?? "").split(/(\[\[[^\]]+\]\])/g).map((part) => {
    const match = part.match(/^\[\[(\/[^|\]]*)\|([^\]]+)\]\]$/);
    if (!match) return esc(part);
    return `<a href="${esc(match[1])}">${esc(match[2])}</a>`;
  }).join("");
}

function guideHtml(guide, clusterHtml) {
  const sectionsHtml = guide.sections.map((section) => {
    const paragraphs = (section.paragraphs || []).map((paragraph) => `<p>${rich(paragraph)}</p>`).join("");
    const bullets = section.bullets?.length ? `<ul>${section.bullets.map((item) => `<li>${rich(item)}</li>`).join("")}</ul>` : "";
    return `<h2>${esc(section.heading)}</h2>${paragraphs}${bullets}`;
  }).join("");
  const table = guide.table ? `<h2>${esc(guide.table.heading)}</h2><div class="table-wrap"><table><thead><tr>${guide.table.headers.map((header) => `<th>${esc(header)}</th>`).join("")}</tr></thead><tbody>${guide.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${rich(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const faqs = guide.faqs?.length ? `<h2>Questions people ask</h2><div class="faq">${guide.faqs.map((item) => `<details><summary>${esc(item.q)}</summary><p>${rich(item.a)}</p></details>`).join("")}</div>` : "";
  const sources = guide.sources?.length ? `<div class="sources"><h2>Sources</h2><ul>${guide.sources.map((source) => `<li><a href="${esc(source.url)}">${esc(source.title)}</a></li>`).join("")}</ul></div>` : "";
  return sectionsHtml + table + clusterHtml + faqs + sources;
}

function hubPage(hub) {
  const parent = hub.parent;
  const heading = hub.guide?.h1 || hub.title;
  const trail = parent
    ? [{ name: "Home", href: "/" }, { name: parent.label, href: parent.href }, { name: heading, href: hub.path }]
    : [{ name: "Home", href: "/" }, { name: heading, href: hub.path }];
  const crumb = crumbs(trail);
  const sectionId = hub.id || hub.sectionId;
  const relatedArticles = articles.filter((article) => {
    if (!parent) return article.section === sectionId || article.tags.includes(sectionId);
    return article.hub === hub.path || article.tags.includes(hub.slug);
  });
  const children = hub.children || [];
  const linked = `
      ${children.length ? `<h2>${hub.guide ? "Topics in this pillar" : "In this section"}</h2><ul class="child-links">${children.map((child) => `<li><a href="${hub.href}${child.slug}/">${esc(child.title)}<span>${esc(child.description)}</span></a></li>`).join("")}</ul>` : ""}
      ${relatedArticles.length ? `<h2>${hub.guide ? "Guides in this cluster" : "Guides"}</h2><ul class="child-links">${relatedArticles.map((article) => `<li><a href="${article.url}">${esc(article.title)}<span>${article.minutes} min read · Updated ${formatDate(article.updated)}</span></a></li>`).join("")}</ul>` : `<p class="note"><strong>A standalone tutorial for this URL is not published yet.</strong> ${parent ? `This page is the working guide. The <a href="${parent.href}">${esc(parent.label)}</a> pillar links the rest of the cluster.` : "New tutorials are added here as they are written."}</p>`}`;
  const prose = hub.guide
    ? guideHtml(hub.guide, linked)
    : `${hub.intro.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}${linked}`;
  const shaped = withToc(prose);
  const pageTitle = hub.guide?.metaTitle || hub.title;
  const pageDescription = hub.guide?.metaDescription || hub.description;
  const body = `
  <header class="page-hero"><div class="wrap">
    ${crumb.html}
    <p class="kicker">${esc(hub.group || hub.label)}</p>
    <h1>${esc(heading)}</h1>
    <p class="lede">${esc(hub.guide?.answer || hub.description)}</p>
    ${hub.guide ? `<p class="byline"><span>By <a href="${author.url}">${esc(author.name)}</a></span><span>Updated ${formatDate(updated)}</span></p>` : ""}
  </div></header>
  <div class="wrap hub-layout">
    <article class="prose">
      ${hub.guide ? `<details class="toc-mobile"><summary>On this page</summary>${shaped.items.map((item) => `<a href="#${item.id}">${esc(item.label)}</a>`).join("")}</details>` : ""}
      ${shaped.html}
    </article>
    <aside>
      ${hub.guide ? `<nav class="toc toc-desktop" aria-label="On this page"><p>On this page</p>${shaped.items.map((item) => `<a href="#${item.id}">${esc(item.label)}</a>`).join("")}</nav>` : ""}
      <p class="kicker">This hub covers</p>
      <ul class="cover-list">${hub.covers.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </aside>
  </div>`;
  const list = relatedArticles.map((article, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: site + article.url,
    name: article.title
  }));
  write(hub.path.slice(1) + "index.html", layout({
    title: pageTitle,
    description: pageDescription,
    path: hub.path,
    robots: hub.guide ? "index, follow" : "noindex, nofollow",
    body,
    graph: [org(), websiteNode(), crumb.data, {
      "@type": "CollectionPage",
      "@id": site + hub.path + "#webpage",
      url: site + hub.path,
      name: heading,
      description: pageDescription,
      isPartOf: { "@id": `${site}/#website` },
      dateModified: updated,
      ...(hub.guide ? { author: { "@type": "Person", name: author.name, url: site + author.url } } : {}),
      mainEntity: { "@type": "ItemList", itemListElement: list }
    }]
  }));
}

function prepareArticles() {
  articles.forEach((article) => {
    const toc = withToc(article.body);
    article.bodyHtml = toc.html;
    article.toc = toc.items;
    article.minutes = readingTime(article.summary + article.body);
    article.url = `/articles/${article.slug}.html`;
    article.category = sections.find((section) => section.id === article.section)?.label || "Guide";
    const cover = covers[article.slug];
    if (!cover) throw new Error(`Missing cover for ${article.slug}`);
    article.coverSrc = `/assets/covers/${cover.file}`;
    article.coverAlt = cover.alt;
  });
}

function articlePage(article) {
  const section = sections.find((item) => item.id === article.section);
  const crumb = crumbs([
    { name: "Home", href: "/" },
    { name: section?.label || "Guides", href: section?.href || "/blog/" },
    { name: article.title, href: article.url }
  ]);
  const tocLinks = article.toc.map((item) => `<a href="#${item.id}">${esc(item.label)}</a>`).join("");
  const related = article.related.map((slug) => articles.find((item) => item.slug === slug)).filter(Boolean);
  const disclosure = article.affiliate
    ? `<p class="disclosure"><strong>Affiliate disclosure.</strong> ${article.affiliate}</p>`
    : `<p class="disclosure"><strong>Disclosure.</strong> This guide is educational. It does not use affiliate links. If that changes, the links will be labeled on this page.</p>`;
  const body = `
  <header class="page-hero"><div class="wrap-narrow">
    ${crumb.html}
    <p class="kicker">${esc(article.category)}</p>
    <h1>${esc(article.title)}</h1>
    <p class="lede">${esc(article.summary)}</p>
    <p class="byline"><span>By <a href="${author.url}">${esc(author.name)}</a></span><span>Published ${formatDate(article.published)}</span><span>Updated ${formatDate(article.updated)}</span><span>${article.minutes} min read</span></p>
    <div class="tag-row">${article.tags.map((tag) => `<a class="tag" href="/search/?q=${encodeURIComponent(tag)}">${esc(tag)}</a>`).join("")}</div>
  </div></header>
  <div class="wrap article-layout">
    <aside class="toc toc-desktop" data-toc><p>On this page</p>${tocLinks}</aside>
    <article class="prose">
      <details class="toc-mobile"><summary>On this page</summary>${tocLinks}</details>
      <figure class="article-figure">
        <img src="${article.coverSrc}" alt="${esc(article.coverAlt)}" width="1200" height="675" decoding="async">
        <figcaption>${esc(article.figure)}</figcaption>
      </figure>
      ${disclosure}
      ${article.bodyHtml}
      <div class="author-card">
        <p class="kicker">About the author</p>
        <h2>${esc(author.name)}</h2>
        <p>${esc(author.summary)}</p>
        <p><a href="${author.url}">Author profile</a></p>
      </div>
      <div class="sources">
        <h2>Sources</h2>
        <ul>${article.sources.map((source) => `<li><a href="${esc(source.url)}" rel="noopener noreferrer">${esc(source.title)}</a></li>`).join("")}</ul>
      </div>
      <div class="related"><h2>Related guides</h2><ul>${related.map((item) => `<li><a href="${item.url}">${esc(item.title)}</a></li>`).join("")}</ul></div>
    </article>
  </div>
  <section class="section navy-band newsletter-band"><div class="wrap news-grid"><div><h2>Grow your digital knowledge.</h2><p>Practical notes on search, content, and websites. No ranking promises.</p></div>${newsletterForm("article-" + article.slug)}</div></section>`;

  write("articles/" + article.slug + ".html", layout({
    title: article.title,
    description: article.description,
    path: article.url,
    robots: article.index ? "index, follow" : "noindex, nofollow",
    body,
    image: article.coverSrc,
    imageAlt: article.coverAlt,
    ogType: "article",
    graph: [org(), websiteNode(), crumb.data, {
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      image: site + article.coverSrc,
      datePublished: article.published,
      dateModified: article.updated,
      author: { "@type": "Person", name: author.name, url: site + author.url },
      publisher: { "@id": `${site}/#organization` },
      mainEntityOfPage: site + article.url,
      url: site + article.url,
      inLanguage: "en",
      articleSection: article.category,
      keywords: article.tags.join(", ")
    }]
  }));
}

function resourcePage(resource) {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Resources", href: "/resources/" }, { name: resource.title, href: resource.path }]);
  const groups = resource.groups.map((group) => `<h2>${esc(group.title)}</h2>${group.intro ? `<p>${esc(group.intro)}</p>` : ""}<ul class="checks">${group.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`).join("");
  const prompts = (resource.prompts || []).map((prompt) => `<h3>${esc(prompt.title)}</h3><p>${esc(prompt.when)}</p><pre><code>${esc(prompt.prompt)}</code></pre>`).join("");
  const body = `<header class="page-hero"><div class="wrap-narrow">${crumb.html}<p class="kicker">${esc(resource.type)}</p><h1>${esc(resource.title)}</h1><p class="lede">${esc(resource.description)}</p></div></header>
  <div class="wrap-narrow prose" style="padding-bottom:4rem"><p>${esc(resource.intro)}</p><p class="note"><strong>How to use this.</strong> Read it on the page or print it. A separate download file is not published for this resource yet.</p>${groups}${prompts}</div>`;
  write(resource.path.slice(1) + "index.html", layout({
    title: resource.title,
    description: resource.description,
    path: resource.path,
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "WebPage", url: site + resource.path, name: resource.title, description: resource.description, isPartOf: { "@id": `${site}/#website` } }]
  }));
}

function policyPage(policy) {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: policy.title, href: policy.path }]);
  const body = `<header class="page-hero"><div class="wrap-narrow">${crumb.html}<h1>${esc(policy.title)}</h1><p class="lede">${esc(policy.description)}</p><p class="fine">Updated ${formatDate(updated)}</p></div></header>
  <div class="wrap-narrow prose" style="padding-bottom:4rem">${policy.sections.map((section) => `<h2>${esc(section.title)}</h2>${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}`).join("")}</div>`;
  write(policy.path.slice(1) + "index.html", layout({
    title: policy.title,
    description: policy.description,
    path: policy.path,
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "WebPage", url: site + policy.path, name: policy.title, description: policy.description }]
  }));
}

function simplePage({ title, description, path, body, robots, crumbs: trail }) {
  const crumb = crumbs(trail);
  write((path === "/" ? "index.html" : path.slice(1) + (path.endsWith(".html") ? "" : "index.html")), layout({
    title, description, path, robots,
    body: `<header class="page-hero"><div class="wrap">${crumb.html}<h1>${esc(title)}</h1><p class="lede">${esc(description)}</p></div></header>${body}`,
    graph: [org(), websiteNode(), crumb.data, { "@type": "WebPage", url: site + path, name: title, description }]
  }));
}

function blogPage() {
  const list = [...articles].sort((a, b) => b.updated.localeCompare(a.updated));
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Articles", href: "/blog/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<p class="kicker">Journal</p><h1>All articles</h1><p class="lede">Educational guides from SEO Rank Guru. New articles appear here when they are published in the content library.</p></div></header>
  <div class="wrap" style="padding-bottom:4rem"><div class="story-grid cols-3">${list.map((article) => storyCard(article)).join("")}</div></div>`;
  write("blog/index.html", layout({
    title: "Articles",
    description: "SEO, AI search, blogging, hosting, and digital marketing guides from SEO Rank Guru.",
    path: "/blog/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "CollectionPage", url: `${site}/blog/`, name: "Articles", mainEntity: { "@type": "ItemList", itemListElement: list.map((article, index) => ({ "@type": "ListItem", position: index + 1, url: site + article.url, name: article.title })) } }]
  }));
}

function categoriesPage() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Categories", href: "/categories/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<h1>All categories</h1><p class="lede">Every learning hub on SEO Rank Guru, grouped the same way as the main menu.</p></div></header>
  <div class="wrap prose" style="padding-bottom:4rem">${sections.map((section) => `<h2><a href="${section.href}">${esc(section.label)}</a></h2><p>${esc(section.description)}</p><ul>${section.children.map((child) => `<li><a href="${section.href}${child.slug}/">${esc(child.title)}</a> — ${esc(child.description)}</li>`).join("")}</ul>`).join("")}</div>`;
  write("categories/index.html", layout({
    title: "Categories",
    description: "Browse SEO, AI search, blogging, WordPress, hosting, and digital marketing hubs.",
    path: "/categories/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "CollectionPage", url: `${site}/categories/`, name: "Categories" }]
  }));
}

function resourcesIndex() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Resources", href: "/resources/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<h1>Free resources</h1><p class="lede">Checklists, templates, and a prompt library. Use them on the page. Files are added only when they actually exist.</p></div></header>
  <div class="wrap" style="padding-bottom:4rem"><div class="res-grid">${resources.map((item) => `<a class="res-item" href="${item.path}"><span class="res-type">${esc(item.type)}</span><h3>${esc(item.title)}</h3><span>→</span></a>`).join("")}</div></div>`;
  write("resources/index.html", layout({
    title: "Free resources",
    description: "SEO checklists, content templates, a blogging planner, and an AI prompt library.",
    path: "/resources/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "CollectionPage", url: `${site}/resources/`, name: "Free resources" }]
  }));
}

function toolsPage() {
  const toolArticles = articles.filter((article) => article.section === "tools" || article.tags.includes("tools") || article.tags.includes("ai"));
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Tools", href: "/tools/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<h1>Tools and automation</h1><p class="lede">How to choose SEO tools and AI assistants without collecting software you will not use.</p></div></header>
  <div class="wrap hub-layout"><article class="prose">
    <p>A tool is useful when it answers a question you already have: which pages are indexed, which queries a page could serve, or where a draft needs a source. Start with free first-party tools from Google and Bing. Add a paid suite only when the free data is not enough.</p>
    <p>AI assistants such as ChatGPT, Claude, and Gemini can speed up outlines and rewrites. They do not replace Search Console, and they should not publish unchecked facts. The automation hub explains where a repeatable workflow helps and where a person still has to decide.</p>
    <h2>Start here</h2>
    <ul class="child-links">
      <li><a href="/seo/seo-tools/">SEO tools<span>What each kind of tool is for.</span></a></li>
      <li><a href="/ai-search/automation/">AI automation<span>Workflows that still need an editor.</span></a></li>
      <li><a href="/resources/prompt-library/">Prompt library<span>Prompts with a fact-checking step.</span></a></li>
      <li><a href="/articles/best-seo-tools.html">A practical SEO tool stack<span>Free tools first.</span></a></li>
      <li><a href="/articles/ai-tools-for-marketers.html">AI tools for marketers<span>Draft, check, then publish.</span></a></li>
    </ul>
    <h2>Related guides</h2>
    <ul class="child-links">${toolArticles.map((article) => `<li><a href="${article.url}">${esc(article.title)}<span>${esc(article.excerpt)}</span></a></li>`).join("")}</ul>
  </article>
  <aside><p class="kicker">Rule of thumb</p><ul class="cover-list"><li>One index report</li><li>One crawler, when the site grows</li><li>One writing assistant</li><li>A human edit before publish</li></ul></aside></div>`;
  write("tools/index.html", layout({
    title: "Tools and automation",
    description: "Practical SEO tools and AI assistants, with a bias toward free data and human editing.",
    path: "/tools/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "CollectionPage", url: `${site}/tools/`, name: "Tools and automation" }]
  }));
}

function aboutPage() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "About", href: "/about/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<p class="kicker">About</p><h1>About SEO Rank Guru</h1><p class="lede">A digital marketing education site for people learning SEO, AI search, blogging, WordPress, and online business.</p></div></header>
  <div class="wrap hub-layout"><article class="prose">
    <p>SEO Rank Guru publishes practical guides. The aim is to help beginners, bloggers, freelancers, site owners, and marketers understand search, use AI carefully, and build websites they can maintain.</p>
    <p>The site is edited from Banasree, Dhaka, Bangladesh, and written in English for a global audience, including readers in Bangladesh, India, the United States, the United Kingdom, and Canada.</p>
    <h2>What this site is</h2>
    <p>It is a knowledge hub: tutorials, category guides, checklists, and tool notes. It is not a client logo wall, and it does not publish rankings, traffic totals, or income claims that have not been documented on the page.</p>
    <h2 id="collaborate">Work with the editor</h2>
    <p>The project is focused on education and project-based SEO. Collaborations, audits, and speaking requests can be sent through the contact page. Pricing depends on the site and the scope. Share the URL and the goal for a quote. A typical reply takes about a day.</p>
    <p>Earlier pages on this domain also described help moving a slow WordPress site to a faster static site. That work is still something you can ask about. It is scoped per project, not sold as a fixed package on this page.</p>
    <p><a class="btn btn-primary" href="/contact/">Contact</a> <a class="btn btn-secondary" href="${author.url}">Meet the author</a></p>
  </article>
  <aside><p class="kicker">On this site</p><ul class="cover-list"><li><a href="/editorial-policy/">Editorial policy</a></li><li><a href="/fact-checking/">Fact-checking</a></li><li><a href="/affiliate-disclosure/">Affiliate disclosure</a></li><li><a href="/corrections/">Corrections</a></li></ul></aside></div>`;
  write("about/index.html", layout({
    title: "About SEO Rank Guru",
    description: "SEO Rank Guru is a practical education site for SEO, AI search, blogging, WordPress, and digital marketing.",
    path: "/about/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "AboutPage", url: `${site}/about/`, name: "About SEO Rank Guru", publisher: { "@id": `${site}/#organization` } }]
  }));
}

function authorPage() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Author", href: author.url }]);
  const list = [...articles].sort((a, b) => b.updated.localeCompare(a.updated));
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<div class="author-grid"><div class="monogram" aria-hidden="true">MS</div><div><p class="kicker">Founder</p><h1>${esc(author.name)}</h1><p class="lede">${esc(author.role)}. ${esc(author.location)}.</p></div></div></div></header>
  <div class="wrap hub-layout"><article class="prose">
    ${author.story.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
    <h2>Areas of focus</h2>
    <ul>${author.expertise.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    <h2>Contact and profiles</h2>
    <ul>
      <li><a href="mailto:${author.email}">${author.email}</a></li>
      <li><a href="/contact/">Contact form</a></li>
      ${author.sameAs.map((url) => `<li><a href="${url}" rel="me noopener noreferrer">${esc(url.replace("https://", ""))}</a></li>`).join("")}
    </ul>
    <h2>Published guides</h2>
    <ul class="child-links">${list.map((article) => `<li><a href="${article.url}">${esc(article.title)}<span>Updated ${formatDate(article.updated)}</span></a></li>`).join("")}</ul>
  </article>
  <aside><p class="kicker">Background published on this site</p><ul class="cover-list">${author.facts.map((fact) => `<li>${esc(fact)}</li>`).join("")}</ul></aside></div>`;
  write("author/musfiqur-rahman-shohel/index.html", layout({
    title: author.name,
    description: "Musfiqur Rahman Shohel is the founder of SEO Rank Guru and the author of its search and marketing guides.",
    path: author.url,
    body,
    graph: [org(), websiteNode(), crumb.data, {
      "@type": "Person",
      "@id": site + author.url + "#person",
      name: author.name,
      url: site + author.url,
      jobTitle: "Founder",
      worksFor: { "@id": `${site}/#organization` },
      email: author.email,
      homeLocation: { "@type": "Place", name: "Dhaka, Bangladesh" },
      sameAs: author.sameAs,
      knowsAbout: author.expertise
    }, { "@type": "ProfilePage", url: site + author.url, mainEntity: { "@id": site + author.url + "#person" } }]
  }));
}

function contactPage() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Contact", href: "/contact/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<h1>Contact</h1><p class="lede">Send a note about a guide, a correction, or project-based SEO help. A reply usually takes about a day.</p></div></header>
  <div class="wrap contact-grid">
    <div>
      <ul class="stack-list">
        <li><strong>Email</strong><a href="mailto:${author.email}">${author.email}</a></li>
        <li><strong>Phone</strong>${esc(author.phone)}</li>
        <li><strong>Location</strong>${esc(author.location)}</li>
      </ul>
    </div>
    <form class="form" action="https://formsubmit.co/${author.formSubmitEmail}" method="post" data-validate data-success-title="Thanks — we got your message." data-success-body="We will reply to the email you entered.">
      <input type="hidden" name="_subject" value="SEO Rank Guru contact">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_captcha" value="false">
      <div class="hp" aria-hidden="true"><label>Company<input name="_honey" tabindex="-1" autocomplete="off"></label></div>
      <label for="name">Name</label><input id="name" name="name" required autocomplete="name">
      <label for="email">Email</label><input id="email" name="email" type="email" required autocomplete="email">
      <label for="url">Website URL, if you have one</label><input id="url" name="url" type="url" placeholder="https://">
      <label for="message">Message</label><textarea id="message" name="message" required></textarea>
      <p class="form-error" data-form-error role="alert"></p>
      <button class="btn btn-primary" type="submit">Send message</button>
      <p class="fine">The form is delivered to ${author.formSubmitEmail}.</p>
    </form>
  </div>`;
  write("contact/index.html", layout({
    title: "Contact",
    description: "Contact SEO Rank Guru in Dhaka for guide questions, corrections, and project-based SEO.",
    path: "/contact/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "ContactPage", url: `${site}/contact/`, name: "Contact" }]
  }));
}

function newsletterPage() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Newsletter", href: "/newsletter/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<h1>Newsletter</h1><p class="lede">Get practical SEO tips, AI updates, blogging strategies, and useful digital marketing resources delivered to your inbox.</p></div></header>
  <div class="wrap" style="max-width:640px;padding-bottom:4rem">${newsletterForm("news-email")}</div>`;
  write("newsletter/index.html", layout({
    title: "Newsletter",
    description: "Subscribe for practical SEO, AI search, blogging, and digital marketing notes from SEO Rank Guru.",
    path: "/newsletter/",
    body,
    graph: [org(), websiteNode(), crumb.data, { "@type": "WebPage", url: `${site}/newsletter/`, name: "Newsletter" }]
  }));
}

function searchPage() {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: "Search", href: "/search/" }]);
  const body = `<header class="page-hero"><div class="wrap">${crumb.html}<h1>Search</h1><p class="lede">Search article titles, guides, categories, resources, and tool notes.</p></div></header>
  <div class="wrap" data-search-page style="padding-bottom:4rem">
    <form action="/search/" method="get" role="search" class="form"><label for="q">Search</label><input id="q" data-q name="q" type="search"></form>
    <div class="filter-bar" data-filters>
      ${["All", "Guide", "Hub", "Resource", "Page"].map((type, index) => `<button type="button" data-type="${type}" class="${index === 0 ? "is-on" : ""}">${type}</button>`).join("")}
    </div>
    <h2 data-count>Results</h2>
    <div data-results></div>
    <h2>Popular searches</h2>
    <div class="chips">${["SEO", "technical SEO", "AEO", "GEO", "WordPress", "hosting", "affiliate", "Google Ads"].map((term) => `<a href="/search/?q=${encodeURIComponent(term)}">${esc(term)}</a>`).join("")}</div>
  </div>`;
  write("search/index.html", layout({
    title: "Search",
    description: "Search SEO Rank Guru guides, categories, and resources.",
    path: "/search/",
    robots: "noindex, nofollow",
    body,
    graph: [websiteNode(), crumb.data]
  }));
}

function notice(path, title, description, text) {
  const crumb = crumbs([{ name: "Home", href: "/" }, { name: title, href: path }]);
  write(path.slice(1) + "index.html", layout({
    title, description, path, robots: "noindex, nofollow",
    body: `<header class="page-hero"><div class="wrap">${crumb.html}<h1>${esc(title)}</h1><p class="lede">${esc(text)}</p><p><a href="/">Back home</a></p></div></header>`,
    graph: [websiteNode()]
  }));
}

function rss() {
  const items = [...articles].sort((a, b) => b.published.localeCompare(a.published)).map((article) => `<item><title>${esc(article.title)}</title><link>${site}${article.url}</link><guid>${site}${article.url}</guid><pubDate>${new Date(article.updated).toUTCString()}</pubDate><description>${esc(article.excerpt)}</description><enclosure url="${site}${article.coverSrc}" type="image/webp"/></item>`).join("");
  write("rss.xml", `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>SEO Rank Guru</title><link>${site}/</link><description>Practical guides on SEO, AI search, blogging, and digital growth.</description>${items}</channel></rss>`);
}

function urlset(urls) {
  const body = urls.map((url) => `  <url>\n    <loc>${site}${url.loc}</loc>\n    <lastmod>${url.lastmod}</lastmod>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function sitemapIndex(files) {
  const body = files.map((file) => `  <sitemap>\n    <loc>${site}/${file.name}</loc>\n    <lastmod>${file.lastmod}</lastmod>\n  </sitemap>`).join("\n");
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`);
}

function cleanup() {
  ["about.html", "blog.html", "contact.html", "services.html", "home2.html", "css/styles.css", "css/home2.css", "js/main.js"].forEach((file) => {
    const target = join(root, file);
    if (existsSync(target)) rmSync(target);
  });
}

prepareArticles();
cleanup();
home();
hubs.forEach(hubPage);
articles.forEach(articlePage);
resources.forEach(resourcePage);
policies.forEach(policyPage);
blogPage();
categoriesPage();
resourcesIndex();
toolsPage();
aboutPage();
authorPage();
contactPage();
newsletterPage();
searchPage();
notice("/newsletter/subscribed/", "Subscription received", "Newsletter signup confirmation.", "If this is the first signup, check the site inbox to confirm the form address. After that, new subscriptions arrive by email.");
notice("/contact/sent/", "Message sent", "Contact form confirmation.", "Your message is on its way to the site inbox. If this is the first form submission, that inbox may need to confirm the form service once.");
write("404.html", layout({
  title: "Page not found",
  description: "That page is not on SEO Rank Guru.",
  path: "/404.html",
  robots: "noindex, nofollow",
  body: `<header class="page-hero"><div class="wrap"><h1>Page not found</h1><p class="lede">The link may be old, or the address may be mistyped. Try search, or start from a learning hub.</p><p><a class="btn btn-primary" href="/search/">Search</a> <a class="btn btn-secondary" href="/categories/">Categories</a></p></div></header>`,
  graph: [websiteNode()]
}));

const index = [];
function addIndex(entry) { index.push(entry); }
articles.forEach((article) => addIndex({ title: article.title, url: article.url, text: article.excerpt, type: "Guide", category: article.category }));
hubs.forEach((hub) => addIndex({
  title: hub.guide?.h1 || hub.title,
  url: hub.path,
  text: hub.guide ? [hub.guide.answer, ...hub.guide.sections.map((section) => section.heading), ...hub.guide.faqs.map((item) => item.q)].join(" ") : hub.description,
  type: "Hub",
  category: hub.group || hub.label
}));
resources.forEach((resource) => addIndex({ title: resource.title, url: resource.path, text: resource.description, type: "Resource", category: resource.type }));
[{ title: "About", url: "/about/", text: "About SEO Rank Guru", category: "About" }, { title: "Meet the author", url: author.url, text: author.summary, category: "Author" }, { title: "Contact", url: "/contact/", text: "Email SEO Rank Guru", category: "Contact" }, { title: "Newsletter", url: "/newsletter/", text: "Subscribe for practical notes", category: "Newsletter" }].forEach((page) => addIndex({ ...page, type: "Page" }));
write("search-index.json", JSON.stringify(index));

const posts = articles.map((article) => ({ loc: article.url, lastmod: article.updated }));
const categories = hubs.map((hub) => ({ loc: hub.path, lastmod: updated }));
const resourceUrls = resources.map((resource) => ({ loc: resource.path, lastmod: updated }));
const pages = [
  { loc: "/", lastmod: updated },
  { loc: "/about/", lastmod: updated },
  { loc: author.url, lastmod: updated },
  { loc: "/contact/", lastmod: updated },
  { loc: "/blog/", lastmod: updated },
  { loc: "/categories/", lastmod: updated },
  { loc: "/resources/", lastmod: updated },
  { loc: "/tools/", lastmod: updated },
  { loc: "/newsletter/", lastmod: updated },
  ...policies.map((policy) => ({ loc: policy.path, lastmod: updated }))
];
const newest = (list) => list.reduce((latest, item) => (item.lastmod > latest ? item.lastmod : latest), updated);
write("post-sitemap.xml", urlset(posts));
write("page-sitemap.xml", urlset(pages));
write("category-sitemap.xml", urlset(categories));
write("resource-sitemap.xml", urlset(resourceUrls));
sitemapIndex([
  { name: "post-sitemap.xml", lastmod: newest(posts) },
  { name: "page-sitemap.xml", lastmod: newest(pages) },
  { name: "category-sitemap.xml", lastmod: newest(categories) },
  { name: "resource-sitemap.xml", lastmod: newest(resourceUrls) }
]);
rss();

const redirects = [
  "/about.html /about/ 301",
  "/blog.html /blog/ 301",
  "/contact.html /contact/ 301",
  "/services.html /about/#collaborate 301",
  "/home2.html / 301",
  "/index.html / 301",
  "/what-is-seo /articles/what-is-seo.html 301",
  "/what-is-seo/ /articles/what-is-seo.html 301",
  "/what-is-on-page-seo /articles/on-page-seo.html 301",
  "/what-is-on-page-seo/ /articles/on-page-seo.html 301",
  "/what-is-off-page-seo /articles/what-is-off-page-seo.html 301",
  "/what-is-off-page-seo/ /articles/what-is-off-page-seo.html 301",
  "/seo-vs-aeo-vs-geo-which-strategy-truly-dominates-search /articles/seo-vs-aeo-geo.html 301",
  "/seo-vs-aeo-vs-geo-which-strategy-truly-dominates-search/ /articles/seo-vs-aeo-geo.html 301",
  "/how-your-small-business-can-benefit-from-digital-marketing-visibility /articles/small-business-digital-marketing.html 301",
  "/how-your-small-business-can-benefit-from-digital-marketing-visibility/ /articles/small-business-digital-marketing.html 301",
  "/musfiqur-rahman-shohel /author/musfiqur-rahman-shohel/ 301",
  "/musfiqur-rahman-shohel/ /author/musfiqur-rahman-shohel/ 301",
  "/contact/ /contact/ 200",
  "/about/ /about/ 200"
];
write("_redirects", redirects.filter((line) => !line.includes(" 200")).join("\n") + "\n");
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
const indexablePaths = ["/seo/", "/ai-search/", "/blogging/", "/web/", "/marketing/"];
const indexableHeaders = indexablePaths.map((path) => `${path}\n  ! X-Robots-Tag\n  X-Robots-Tag: index, follow\n\n${path}index.html\n  ! X-Robots-Tag\n  X-Robots-Tag: index, follow`).join("\n\n");
const clusterHeaders = ["/seo/*/", "/ai-search/*/", "/blogging/*/", "/web/*/", "/marketing/*/"].map((path) => `${path}\n  ! X-Robots-Tag\n  X-Robots-Tag: index, follow`).join("\n\n");
const articleHeaders = articles.filter((article) => article.index).map((article) => `/articles/${article.slug}.html\n  ! X-Robots-Tag\n  X-Robots-Tag: index, follow\n\n/articles/${article.slug}\n  ! X-Robots-Tag\n  X-Robots-Tag: index, follow`).join("\n\n");
write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/\n  X-Robots-Tag: noindex, nofollow\n\n/*.html\n  X-Robots-Tag: noindex, nofollow\n\n${indexableHeaders}\n\n${clusterHeaders}\n\n${articleHeaders}\n\n/css/*\n  Cache-Control: public, max-age=604800\n\n/js/*\n  Cache-Control: public, max-age=604800\n\n/assets/*\n  Cache-Control: public, max-age=2592000\n`);

console.log(`Built ${articles.length} articles, ${hubs.length} hubs, ${resources.length} resources.`);
