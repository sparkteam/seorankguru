const starter = { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" };
const helpful = { title: "Creating helpful, reliable, people-first content — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" };
const aiGuide = { title: "Google’s guide to optimizing for generative AI features on Google Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" };
const attribution = { title: "Attribution and factuality in Search generative AI features", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality" };
const spam = { title: "Spam policies for Google web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" };
const aiContent = { title: "Google Search’s guidance about AI-generated content", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" };
const geoPaper = { title: "GEO: Generative Engine Optimization (Aggarwal et al., arXiv)", url: "https://arxiv.org/abs/2311.09735" };
const adsHelp = { title: "Google Ads Help", url: "https://support.google.com/google-ads" };
const searchConsole = { title: "Google Search Console", url: "https://search.google.com/search-console" };

export const articles = [
  {
    slug: "what-is-seo",
    title: "What Is SEO? A Beginner’s Guide",
    description: "SEO is the work of helping a useful page get crawled, indexed, and matched to the right query. Rankings are not guaranteed.",
    section: "seo",
    hub: "/seo/fundamentals/",
    tags: ["fundamentals", "seo"],
    published: "2023-01-24",
    updated: "2026-12-12",
    featured: 1,
    excerpt: "A plain explanation of crawl, index, and rank — and a first-month plan that does not promise positions.",
    summary: "Search engine optimization is how you make a website eligible to be found for queries it truly answers. This guide explains the moving parts and a sensible order of work.",
    figure: "Crawl, then index, then a page that matches the query.",
    sources: [starter, helpful, searchConsole],
    related: ["on-page-seo", "technical-seo-checklist", "keyword-research"],
    body: `
<p class="note"><strong>About this guide.</strong> An earlier article, “What is SEO,” was published on this site on 24 January 2023. The full original text is not on the live site, and the Wayback Machine was unavailable while this version was prepared. This is a new guide on the same subject.</p>
<h2>A direct definition</h2>
<p>SEO is the practice of improving a website so search engines can find its pages and show them to people whose queries those pages answer. The usual goal is unpaid visits from search results. Those visits are often called organic traffic.</p>
<p>SEO is not a switch that forces a ranking. Other sites answer the same question. Ranking systems change. A page can be well built and still sit below a source readers already trust.</p>
<h2>How a search engine uses your site</h2>
<p>Three jobs come before a ranking conversation.</p>
<ol>
<li><strong>Crawl.</strong> A crawler requests URLs and follows links. A page blocked in robots.txt, trapped in a redirect loop, or linked from nowhere may never be seen.</li>
<li><strong>Index.</strong> The system stores the page if it considers the URL worth keeping. A noindex tag, a duplicate, or a thin page can stay out.</li>
<li><strong>Rank.</strong> When someone searches, the system picks indexed pages that seem relevant and useful. Your title, content, links, and the query itself all play a part. The exact formula is not published.</li>
</ol>
<p>Google’s SEO Starter Guide is the primary public introduction to this process. Read it alongside any third-party tutorial, including this one.</p>
<h2>The parts you can actually work on</h2>
<div class="table-wrap"><table>
<thead><tr><th>Part</th><th>You control</th><th>You do not control</th></tr></thead>
<tbody>
<tr><td>Technical SEO</td><td>Status codes, sitemaps, canonicals, mobile pages, HTTPS</td><td>How often a crawler returns</td></tr>
<tr><td>On-page SEO</td><td>Titles, headings, answers, internal links, media</td><td>Which query a person types next</td></tr>
<tr><td>Off-page SEO</td><td>Pages worth citing, and how you ask for a reference</td><td>Whether another site links</td></tr>
</tbody>
</table></div>
<h2>A first month, in order</h2>
<ol>
<li>Pick one audience and one subject. Write it in a sentence.</li>
<li>Verify the site in Google Search Console and Bing Webmaster Tools.</li>
<li>Make sure the important URLs return 200, use HTTPS, and are linked from the homepage or a hub.</li>
<li>Publish or improve a small set of pages that each answer one question.</li>
<li>Write titles that say what the page is, not a stack of synonyms.</li>
<li>Look at queries after a few weeks. Improve the page that is almost relevant before you invent a new URL.</li>
</ol>
<div class="tip"><strong>Tip.</strong> If two drafts would answer the same question, publish one. Point any extra URL at it with a single redirect.</div>
<h2>What to ignore at the start</h2>
<ul>
<li>Guaranteed page-one offers.</li>
<li>Keyword density targets.</li>
<li>Buying links.</li>
<li>A large tool subscription before Search Console is even installed.</li>
<li>Advice that treats AI citations as something you can demand.</li>
</ul>
<h2>Questions people ask first</h2>
<div class="faq">
<details><summary>How long does SEO take?</summary><p>New pages can be crawled quickly and still take months to earn steady visits. Technical fixes sometimes show up in coverage reports sooner than content does in rankings. Treat the work as ongoing.</p></details>
<details><summary>Is SEO dead because of AI answers?</summary><p>No. Google’s own documentation says its generative features on Search rely on core ranking systems and indexed pages. AI changes how some answers are displayed. It does not remove the need for a crawlable, useful page.</p></details>
</div>`
  },
  {
    slug: "on-page-seo",
    title: "What Is On-Page SEO?",
    description: "On-page SEO is the work on a single URL: intent, title, headings, links, media, and a page that is easy to use.",
    section: "seo",
    hub: "/seo/on-page-seo/",
    tags: ["on-page-seo", "seo"],
    published: "2023-11-05",
    updated: "2026-12-12",
    featured: 5,
    excerpt: "Titles, intent, headings, and internal links — the parts of SEO that live on the page itself.",
    summary: "On-page SEO is everything you improve on one URL so it answers a specific query clearly. It includes the words, the structure, and the basic experience of reading the page.",
    figure: "One URL, one intent, one clear title.",
    sources: [starter, helpful],
    related: ["what-is-seo", "keyword-research", "10-seo-best-practices"],
    body: `
<p class="note"><strong>About this guide.</strong> A shorter on-page SEO article has lived on this site, and an earlier WordPress article, “What is On-Page SEO?”, was dated 5 November 2023. The full old text was not recoverable. This version keeps the same subject and expands the explanation.</p>
<h2>Definition</h2>
<p>On-page SEO is the set of changes you make on a page you control. The title, the main heading, the order of sections, the internal links, the images, and the speed of that template all sit here. Links from other websites are off-page. Server rules that block crawling are technical. The line is practical, not sacred: a broken template can ruin on-page work.</p>
<h2>Start with intent</h2>
<p>Read the query as a job. “What is on-page SEO?” asks for a definition. “On-page SEO checklist” asks for steps. “On-page SEO services” asks for a provider. One URL can mention neighboring jobs. It should win the one it chose.</p>
<p>Look at the current results before you draft. Note the format that already satisfies people: a definition, a tutorial, a comparison, or a product page. Match the format if it is what the reader needs. Do not copy the pages.</p>
<h2>Title and H1</h2>
<p>The title element is the usual blue link. The H1 is the heading on the page. They can match. They should not be a list of every variant you hope to rank for.</p>
<ul>
<li>Say the topic in ordinary words.</li>
<li>Put the specific subject first.</li>
<li>Leave room for a page that is updated later. Dates in titles go stale.</li>
</ul>
<h2>Structure that can be scanned</h2>
<p>Use H2s for the real sections and H3s inside them. Open a section with the answer, then the detail. A reader who arrived from search should not have to survive three anecdotes before the definition.</p>
<div class="tip"><strong>Tip.</strong> If you cannot write the H2s before the draft, you do not know the page yet. Go back to the question.</div>
<h2>Internal links and media</h2>
<p>Link to the next page a serious reader needs, with anchor text that describes that page. Alt text should describe an image that carries information. Decorative icons can have empty alt text.</p>
<p>Name files in a readable way if you can. A screenshot of a settings panel is more useful than a stock photo of a laptop, and it needs a caption if the reader must notice a specific control.</p>
<h2>A single-page pass</h2>
<ol>
<li>One intent.</li>
<li>A title and H1 that state it.</li>
<li>A definition or result near the top.</li>
<li>Sections that cover the objections and the steps.</li>
<li>Links to your own related guides.</li>
<li>A last look on a phone.</li>
</ol>`
  },
  {
    slug: "what-is-off-page-seo",
    title: "What Is Off-Page SEO?",
    description: "Off-page SEO is the reputation and references your site earns elsewhere. It is not a license to buy links.",
    section: "seo",
    hub: "/seo/off-page-seo/",
    tags: ["off-page-seo", "link-building", "seo"],
    published: "2024-02-26",
    updated: "2026-12-12",
    excerpt: "Links and mentions can support a page. Schemes that exist only to pass rankings are a spam risk.",
    summary: "Off-page SEO covers references you do not fully control: links, mentions, and the credibility of the sites that cite you.",
    figure: "Other sites point to a page because it is useful to their readers.",
    sources: [spam, starter],
    related: ["what-is-seo", "10-seo-best-practices", "on-page-seo"],
    body: `
<p class="note"><strong>About this guide.</strong> An earlier article, “What is Off-page SEO?”, was published on this site on 26 February 2024. Its full text was not recoverable. This guide keeps the beginner explanation — off-page work is about references from other sites — and states the limits clearly.</p>
<h2>Definition</h2>
<p>Off-page SEO is the work connected to your site that happens on other sites. A link is the clearest example. A mention of your brand without a link, a citation in a report, and a profile that sends the right audience can matter too. You can influence this work. You cannot honestly control it the way you control a title tag.</p>
<h2>What a useful link is</h2>
<p>A useful link exists because the other page’s reader might need yours. The source is on a related topic. The link is a normal part of the sentence, not a block of paid keywords in a footer. You could explain the link to the other editor without embarrassment.</p>
<ul>
<li>A tutorial cites your original checklist.</li>
<li>A local directory lists a real business, with a consistent name and address.</li>
<li>A journalist links to a page that documented a method.</li>
</ul>
<h2>What creates risk</h2>
<p>Google’s spam policies describe link schemes: buying or selling links that pass ranking credit, excessive exchanges, automated links, and private networks built to manipulate rankings. This site will not provide a method for doing those things.</p>
<div class="note"><strong>Important.</strong> “More links” is not a strategy. A handful of references from pages that make sense will teach you more than a spreadsheet of domains you do not recognize.</div>
<h2>Work that belongs before outreach</h2>
<ol>
<li>Make the page specific enough to cite. A definition copied from ten other blogs is not that page.</li>
<li>Show who wrote it and when it was updated.</li>
<li>Use internal links so the citeable page is not an orphan.</li>
<li>Then tell relevant people it exists, once, like a person.</li>
</ol>
<h2>How this fits the rest of SEO</h2>
<p>Off-page work does not repair a site that cannot be crawled, and it does not turn a thin page into an authority. Treat it as the public life of a page that already deserves a reference.</p>`
  },
  {
    slug: "10-seo-best-practices",
    title: "10 SEO Best Practices",
    description: "Ten durable SEO practices: intent, titles, internal links, index hygiene, speed, and honest measurement.",
    section: "seo",
    hub: "/seo/fundamentals/",
    tags: ["fundamentals", "audits", "seo"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Practices that still apply after a tool or a tactic falls out of fashion.",
    summary: "These ten practices are the ones worth keeping when a checklist gets noisy. They favor clear pages, clean indexation, and reports you can act on.",
    figure: "Ten habits, from intent to measurement.",
    sources: [starter, helpful, searchConsole],
    related: ["what-is-seo", "technical-seo-checklist", "on-page-seo"],
    body: `
<p>The short version of this article used to live on the site as a single paragraph. This is the full list, written as practices rather than ranking promises.</p>
<h2>1. Match one intent per URL</h2>
<p>Decide what the page is for before you write. A definition, a tutorial, and a sales page can live on the same website. They should not be forced into one vague URL.</p>
<h2>2. Write titles for humans</h2>
<p>The title should tell a searcher what they will get. If you need five synonyms to feel covered, the page is unfocused.</p>
<h2>3. Use a visible heading structure</h2>
<p>One H1. H2s for sections. H3s for steps inside a section. Headings are a map, not a keyword slot.</p>
<h2>4. Keep important pages crawlable</h2>
<p>HTTPS, a real status code, a canonical you intend, and internal links from pages people already visit. Check robots.txt after every redesign.</p>
<h2>5. Link your own pages on purpose</h2>
<p>Point readers to the next explanation. Orphan pages are easy to forget and hard for crawlers to value.</p>
<h2>6. Earn references instead of manufacturing them</h2>
<p>Publish something citeable. Skip paid link schemes. Google’s spam policies are public, and they are clearer than most outreach templates.</p>
<h2>7. Make the page tolerable on a phone</h2>
<p>Readable type, tap targets that are not crowded, and images that do not shove the text below a huge banner.</p>
<h2>8. Update facts, not just the date</h2>
<p>Change the updated date when the substance changes. A fresh date on a stale price is worse than an old page that admits its age.</p>
<h2>9. Add structured data only when it describes the page</h2>
<p>Markup should match visible content. Do not mark a blog post as a product or a course to chase a rich result the page is not.</p>
<h2>10. Measure queries and pages</h2>
<p>Use Search Console for queries and coverage. Use analytics for what people did next. Annotate the week you published or redirected something, so you do not invent a cause later.</p>
<div class="tip"><strong>Tip.</strong> If a practice needs a tool you do not understand yet, do the version with a spreadsheet and Search Console first.</div>`
  },
  {
    slug: "technical-seo-checklist",
    title: "Technical SEO Checklist",
    description: "A practical technical SEO checklist: hosts, status codes, sitemaps, canonicals, templates, and index coverage.",
    section: "seo",
    hub: "/seo/technical-seo/",
    tags: ["technical-seo", "audits", "seo"],
    published: "2026-12-12",
    updated: "2026-12-12",
    featured: 6,
    excerpt: "Fix access and indexation before you rewrite another title.",
    summary: "Technical SEO is the set of conditions that let a crawler reach the right URL and let you see what happened. This checklist is the order to use on a normal content site.",
    figure: "The canonical URL should be the one you meant to publish.",
    sources: [starter, searchConsole],
    related: ["what-is-seo", "10-seo-best-practices", "wordpress-setup"],
    body: `
<h2>Before the content edit</h2>
<p>A new headline cannot help a URL that redirects in a circle or ships with noindex left on from a staging site. Do this pass first. The printable version is the <a href="/resources/technical-seo-checklist/">technical SEO checklist</a>.</p>
<h2>Host and protocol</h2>
<ul>
<li>One hostname is canonical. HTTP and the other hostname 301 to it.</li>
<li>The certificate is valid.</li>
<li>The homepage returns 200, not a soft error inside a 200 page.</li>
</ul>
<h2>Robots and sitemaps</h2>
<p>Read robots.txt as a set of instructions, not as a ranking file. Disallow rules should match a reason you can say aloud. The XML sitemap should list canonical, indexable URLs. It is a hint, not a command to index everything.</p>
<h2>Canonicals, duplicates, and redirects</h2>
<p>Each indexable page should canonical to itself unless it is a true duplicate. Parameter URLs, print views, and http copies need a plan. When you change a URL, use one 301 to the final page. Chains waste crawl attention and confuse analytics.</p>
<div class="note"><strong>Note.</strong> A missing page should return 404 or 410. Serving the homepage for every unknown URL makes dead addresses look like duplicates of the front page.</div>
<h2>Templates</h2>
<ul>
<li>Indexable templates have a title, a meta description, and one H1.</li>
<li>Pagination is intentional.</li>
<li>Images in the template have dimensions.</li>
<li>Structured data matches the visible page.</li>
</ul>
<h2>What to open in Search Console</h2>
<p>Page indexing, sitemaps, and a sample of important URLs inspected one by one. If a URL is excluded, read the reason before you add another plugin. Coverage jargon is annoying, but it is more honest than a third-party score.</p>
<h2>Speed, at a useful depth</h2>
<p>Start with the largest image, the extra font weights, and the scripts you do not need. Core Web Vitals are worth knowing. They are not a substitute for a page that answers the query.</p>`
  },
  {
    slug: "keyword-research",
    title: "A Practical Keyword Research Guide",
    description: "Keyword research groups the language people use into pages. Volume numbers are clues, not orders.",
    section: "seo",
    hub: "/seo/keyword-research/",
    tags: ["keyword-research", "seo"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Collect the words readers use, group them by intent, and assign one primary page.",
    summary: "Keyword research is how you learn the language of a topic and decide which questions deserve a URL. You can start without a paid tool.",
    figure: "Group similar questions onto one page.",
    sources: [starter, searchConsole, { title: "Keyword research template", url: "https://seorankguru.com/resources/keyword-research-template/" }],
    related: ["what-is-seo", "on-page-seo", "start-a-blog"],
    body: `
<h2>What you are collecting</h2>
<p>A keyword is not a prize. It is evidence of words people use. Research turns that evidence into a map: this page owns this question, that page owns the comparison, and these three phrases are the same intent so they share a URL.</p>
<h2>Intent comes before volume</h2>
<div class="table-wrap"><table>
<thead><tr><th>Intent</th><th>The person is trying to</th><th>A fitting page</th></tr></thead>
<tbody>
<tr><td>Know</td><td>Understand a term or a process</td><td>Explainer or tutorial</td></tr>
<tr><td>Compare</td><td>Choose between approaches or products</td><td>Comparison with criteria</td></tr>
<tr><td>Do</td><td>Complete a task or buy</td><td>Steps, or a product page you actually sell</td></tr>
<tr><td>Visit</td><td>Find a place or a brand</td><td>Local or brand page</td></tr>
</tbody>
</table></div>
<p>A high number beside a query does not mean you should write the page. If you cannot add anything a careful reader cannot already get, leave it.</p>
<h2>Sources that do not require a suite</h2>
<ul>
<li>Questions readers email you.</li>
<li>Search Console queries on pages you already have.</li>
<li>Autocomplete and the related questions on a results page. Use them as language, then check the results yourself.</li>
<li>Your own site search, if you have it.</li>
</ul>
<p>Paid tools estimate volume and show other sites’ pages. Those estimates differ by vendor. Record the source of each number so you do not treat it as a census later.</p>
<h2>Group, then name the URL</h2>
<ol>
<li>Dump phrases into the <a href="/resources/keyword-research-template/">keyword research template</a>.</li>
<li>Cluster rows that would be answered by the same page.</li>
<li>Pick a primary phrase that matches the title. Keep the others as sections, not as extra pages.</li>
<li>If a page already exists, improve it instead of creating a near-duplicate.</li>
</ol>
<div class="tip"><strong>Tip.</strong> The internal link is part of the research. A cluster without links is a spreadsheet, not a site.</div>`
  },
  {
    slug: "seo-vs-aeo-geo",
    title: "SEO vs AEO vs GEO",
    description: "SEO, AEO, and GEO describe overlapping work. Google says generative search optimization is still SEO. Citations are not guaranteed.",
    section: "ai-search",
    hub: "/ai-search/geo/",
    tags: ["aeo", "geo", "optimization", "ai", "ai-search"],
    published: "2025-12-03",
    updated: "2026-12-12",
    featured: 2,
    excerpt: "How the three labels differ, where they overlap, and what Google’s documentation says.",
    summary: "SEO is the discipline. AEO and GEO are names people use for writing and packaging pages so answer systems can use them. They are not a promise of placement.",
    figure: "Three labels, one requirement: a page worth retrieving.",
    sources: [aiGuide, attribution, geoPaper, starter],
    related: ["what-is-aeo", "what-is-geo", "optimize-for-ai-search"],
    body: `
<p class="note"><strong>About this guide.</strong> An earlier article compared SEO, AEO, and GEO on 3 December 2025. The indexed URL now redirects to this page. The short version on the static site said to use all three together. This update keeps that idea and adds Google’s later documentation, which treats the work as SEO.</p>
<h2>Three definitions</h2>
<div class="table-wrap"><table>
<thead><tr><th>Term</th><th>What people usually mean</th><th>What it is not</th></tr></thead>
<tbody>
<tr><td>SEO</td><td>Making pages crawlable, indexable, and relevant in search</td><td>A guaranteed rank</td></tr>
<tr><td>AEO</td><td>Answer engine optimization: stating a direct, accurate answer that a snippet or an answer product could use</td><td>A Google product name</td></tr>
<tr><td>GEO</td><td>Generative engine optimization: a research and industry term for visibility inside generated answers</td><td>A separate Google ranking system</td></tr>
</tbody>
</table></div>
<h2>What Google says</h2>
<p>Google’s guide to generative AI features on Search says those features are rooted in core ranking and quality systems. Pages are retrieved from the index, and links in the response are supposed to support the statements. In that same guide, Google says AEO and GEO are terms you may see, and that from Search’s perspective optimizing for generative AI search is still SEO.</p>
<p>That does not make the labels useless. Readers search for them. It does mean you should be skeptical of a service that sells GEO as if it bypasses ordinary quality, indexation, or helpfulness.</p>
<h2>Where the paper fits</h2>
<p>A 2023 paper, “GEO: Generative Engine Optimization,” used the term for methods of improving visibility in generative engines and proposed a benchmark. It is a research source for the phrase. It is not Google’s documentation, and its tactics are not a checklist this site endorses without a current primary source.</p>
<h2>How to use the ideas together</h2>
<ol>
<li>Do the SEO: one clear URL, internal links, indexation, a specific purpose.</li>
<li>Do the AEO writing: define the term in the opening, use question-shaped headings where they help, and keep the answer accurate.</li>
<li>Do the GEO hygiene people actually control: name entities clearly, cite sources, show the author, and update facts.</li>
</ol>
<div class="note"><strong>Do not promise this.</strong> No formatting pattern guarantees an AI Overview, a ChatGPT citation, or a featured snippet.</div>
<h2>A sensible test</h2>
<p>If the advice still helps a person who never sees an AI answer — because the page is clearer and better sourced — keep it. If it only makes sense as a trick for a model, drop it.</p>`
  },
  {
    slug: "what-is-aeo",
    title: "What Is AEO?",
    description: "AEO means answer engine optimization: writing a direct, sourced answer. It does not force an AI citation.",
    section: "ai-search",
    hub: "/ai-search/aeo/",
    tags: ["aeo", "ai", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Answer engine optimization is a writing practice. Google still frames the visibility problem as SEO.",
    summary: "AEO is the habit of answering a question clearly enough that a search feature or an answer product can understand the page. Clarity is the goal. A citation is not owed to you.",
    figure: "Put the definition where a reader can find it immediately.",
    sources: [aiGuide, helpful],
    related: ["seo-vs-aeo-geo", "what-is-geo", "on-page-seo"],
    body: `
<h2>Definition</h2>
<p>Answer engine optimization, or AEO, is an industry name for structuring content so an “answer engine” can extract a response. The engines people mean include featured snippets, voice-style results, and chat or overview products that quote the web.</p>
<p>There is no AEO setting in Google Search Console. Google’s generative-AI guide says this kind of work, from Search’s point of view, is still SEO.</p>
<h2>What the writing looks like</h2>
<ul>
<li>The question is obvious in the title or an H2.</li>
<li>The next sentences answer it, in words a non-specialist can repeat correctly.</li>
<li>The rest of the section adds limits, steps, or an example.</li>
<li>Facts that could go stale have a source and a date nearby.</li>
</ul>
<div class="tip"><strong>Example.</strong> This page opens with a definition of AEO, then says what AEO is not. A reader, or a system summarizing the page, does not have to guess which sentence is the claim.</div>
<h2>What AEO does not do</h2>
<p>It does not let you stuff a page with questions you do not answer. It does not justify hidden text. It does not replace technical access to the URL. A beautiful answer on a noindex page is invisible to Google Search.</p>
<h2>A small editing pass</h2>
<ol>
<li>Underline the sentence that is the answer. If you cannot find it, write it.</li>
<li>Delete the introduction that only delays that sentence.</li>
<li>Add the condition: who the answer is for, and when it does not apply.</li>
<li>Link the deeper guide instead of repeating it badly.</li>
</ol>`
  },
  {
    slug: "what-is-geo",
    title: "What Is GEO?",
    description: "GEO means generative engine optimization, a term from a 2023 research paper and later marketing use. Google still calls the Search work SEO.",
    section: "ai-search",
    hub: "/ai-search/geo/",
    tags: ["geo", "ai", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "The term is real. A guaranteed citation in an AI answer is not.",
    summary: "GEO is shorthand for trying to be included, accurately, when a generative system answers with the help of web sources. On Google Search, that still depends on ordinary retrieval and quality systems.",
    figure: "GEO is a label for visibility in generated answers, not a magic tag.",
    sources: [geoPaper, aiGuide, attribution],
    related: ["seo-vs-aeo-geo", "what-is-aeo", "optimize-for-ai-search"],
    body: `
<h2>Definition</h2>
<p>GEO stands for generative engine optimization. In a 2023 paper by Aggarwal and co-authors, also titled “GEO: Generative Engine Optimization,” the phrase names a way of thinking about visibility when a generative system synthesizes an answer from sources. Marketers later stretched the acronym to cover almost any AI-search tactic.</p>
<h2>The part that is easy to oversell</h2>
<p>A generated answer may cite a page, mention a brand, or do neither. Selection differs by product. Google has described AI Overviews as grounded in Search results and has said that optimizing for those features is still SEO. A GEO package that claims a quota of citations is selling something the systems do not offer as a setting.</p>
<div class="note"><strong>How to read a GEO pitch.</strong> Ask which product it affects, which public documentation supports the method, and what happens if the page is not indexed. If the answer is a list of secret triggers, walk away.</div>
<h2>Work that still belongs under the label</h2>
<ul>
<li>Pages that are allowed to be indexed and eligible for a snippet.</li>
<li>Specific claims, not a remix of the current top ten results.</li>
<li>Named authors, dates, and sources a reader can open.</li>
<li>Entities described in plain language: the product, the concept, the place, the person.</li>
<li>Corrections when a fact changes, so a citation does not preserve an error.</li>
</ul>
<h2>What this site will not teach</h2>
<p>This library does not teach cloaking, hidden prompts, or scaled pages built only to bait an answer engine. Those patterns collide with the same spam ideas Google already publishes: manipulation, and content created primarily to game visibility.</p>`
  },
  {
    slug: "optimize-for-ai-search",
    title: "How to Optimize Content for AI Search",
    description: "Make pages retrievable, specific, sourced, and maintained. That is the practical version of AI search optimization.",
    section: "ai-search",
    hub: "/ai-search/optimization/",
    tags: ["optimization", "ai-content", "ai", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-12",
    featured: 3,
    excerpt: "Indexation, original detail, citations, and updates — without a promise that a model will quote you.",
    summary: "Optimizing for AI search means making a page a safe, specific source for systems that retrieve web pages and then write. It is an editorial standard, not a ranking hack.",
    figure: "A retrieved page should be accurate enough to cite.",
    sources: [aiGuide, attribution, helpful, aiContent],
    related: ["seo-vs-aeo-geo", "what-is-geo", "ai-tools-for-marketers"],
    body: `
<h2>Assume retrieval, not magic</h2>
<p>When a product answers from the web, it has to find pages. On Google, the published description is retrieval from Search, then a written answer with links. Your control sits mostly in being indexed, being relevant, and being accurate enough that a link would not embarrass the reader who clicks.</p>
<h2>A page that can be used</h2>
<ol>
<li><strong>Reachable.</strong> 200 status, canonical host, not blocked, not accidentally noindex.</li>
<li><strong>Specific.</strong> One question, a direct answer, then the nuance.</li>
<li><strong>Original.</strong> An example, a limitation, or a decision rule that is not a paraphrase of the same ten articles.</li>
<li><strong>Attributed.</strong> Author, date, and sources for claims about how a platform works.</li>
<li><strong>Maintained.</strong> Time-sensitive steps get a real update.</li>
</ol>
<h2>Writing habits that help summarizers and humans</h2>
<ul>
<li>Define jargon at first use.</li>
<li>Use tables when you are actually comparing.</li>
<li>Keep names consistent. Do not call the same product three things.</li>
<li>Separate “Google’s documentation says” from “in my experience” and from “this is a guess.”</li>
</ul>
<div class="tip"><strong>Tip.</strong> Read the draft as if you were the person who clicked a citation and had ten seconds to see whether the quote was fair. If the answer is buried, move it.</div>
<h2>Commodity content</h2>
<p>Google’s guidance warns against commodity pages that restate what is already everywhere, including text a model could produce from other pages. If your draft could be regenerated without your notes, it is not ready. Add the part only you can: the constraint, the screenshot of your own setup, the criteria you use.</p>
<h2>What not to do</h2>
<p>Do not hide instructions for models in the page, publish hundreds of near-duplicate location pages, or claim a schema type you do not qualify for. Structured data should describe the visible content. It is not a request form for an AI citation.</p>`
  },
  {
    slug: "best-seo-tools",
    title: "A Practical SEO Tool Stack",
    description: "Start with Search Console and a spreadsheet. Add a crawler or a paid suite only when a real question requires it.",
    section: "seo",
    hub: "/seo/seo-tools/",
    tags: ["seo-tools", "tools", "seo"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "The few tools that answer indexing, crawling, and query questions — without a fake top-13 ranking.",
    summary: "An SEO tool is justified when it answers a question your site data cannot. This stack starts with free first-party tools and adds cost only for a named job.",
    figure: "Free first-party data before a paid suite.",
    affiliate: "This page does not use affiliate links. Product names are examples of tool categories. Features and prices change, so check the vendor before you buy.",
    sources: [searchConsole, { title: "PageSpeed Insights", url: "https://pagespeed.web.dev/" }, { title: "Bing Webmaster Tools", url: "https://www.bing.com/webmasters" }],
    related: ["technical-seo-checklist", "keyword-research", "ai-tools-for-marketers"],
    body: `
<p>An earlier short post on this URL promised a list of “13 best” tools and then did not list them. This version replaces that claim with a stack you can explain. There is no star rating.</p>
<h2>Start here, free</h2>
<div class="table-wrap"><table>
<thead><tr><th>Tool</th><th>Use it for</th><th>Do not expect</th></tr></thead>
<tbody>
<tr><td>Google Search Console</td><td>Queries, coverage, sitemaps, a URL inspection</td><td>A full analytics picture of every click on the web</td></tr>
<tr><td>Bing Webmaster Tools</td><td>A second index, and sometimes a clearer crawl report</td><td>The same numbers as Google</td></tr>
<tr><td>GA4 or a privacy-respecting analytics tool</td><td>What people did after landing</td><td>Keyword-level truth for every visit</td></tr>
<tr><td>PageSpeed Insights</td><td>A lab look at a template, plus field data when it exists</td><td>A single score that replaces content quality</td></tr>
</tbody>
</table></div>
<h2>Add a crawler when the site grows</h2>
<p>Screaming Frog and similar crawlers fetch your URLs the way a robot might and export status codes, titles, canonicals, and broken links. They earn their place once you cannot click every URL yourself. You still have to decide which rows matter.</p>
<h2>Paid research suites</h2>
<p>Ahrefs, Semrush, and similar products overlap: keyword estimates, link indexes, and site audits. Pick one if you regularly need data you cannot see in Search Console, such as topics you do not rank for at all. They disagree with each other. Record which tool a number came from.</p>
<p>Keyword Planner inside Google Ads is another source of language and rough ranges. It is built for advertisers. Treat it as a clue.</p>
<h2>A lean rule</h2>
<ol>
<li>One index report.</li>
<li>One analytics tool.</li>
<li>One crawler, when needed.</li>
<li>One paid research suite, only if the question remains.</li>
<li>A spreadsheet so decisions survive the logout.</li>
</ol>
<div class="note"><strong>AI assistants</strong> are not a replacement for this list. They can explain an export. They should not invent the export. See the <a href="/articles/ai-tools-for-marketers.html">AI tools note</a>.</div>`
  },
  {
    slug: "best-seo-blogs",
    title: "SEO Publications Worth Reading",
    description: "Start with Google’s documentation, then read independent publications with a method you can check.",
    section: "blogging",
    hub: "/blogging/tips/",
    tags: ["tips", "content-writing", "blogging"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Official docs first, then publishers that show how they know something.",
    summary: "The best reading list for a beginner is short: the official documentation, then a few publications that separate evidence from opinion.",
    figure: "Read the primary documentation before the commentary.",
    sources: [starter, helpful, { title: "Google Search Central Blog", url: "https://developers.google.com/search/blog" }],
    related: ["what-is-seo", "10-seo-best-practices", "start-a-blog"],
    body: `
<p>The earlier version of this page said to follow official docs first and then reputable publishers. That advice still stands. This version names specific places and a way to read them. It is not a ranked contest, and it does not imply these organizations endorse SEO Rank Guru.</p>
<h2>Start with the primary source</h2>
<ul>
<li><a href="https://developers.google.com/search/docs">Google Search Central documentation</a> for how Google says Search works.</li>
<li><a href="https://developers.google.com/search/blog">The Search Central blog</a> for changes and explanations.</li>
<li>Bing’s webmaster documentation when you care about that index too.</li>
</ul>
<p>If a blog contradicts the docs, believe the docs unless the blog shows new evidence and a date. Documentation changes. Check the page you cite.</p>
<h2>Independent reading</h2>
<p>These publications have a long public record. Read them critically. They also sell tools, courses, or ads.</p>
<ul>
<li>Search Engine Journal and Search Engine Land, for news and explainers. Confirm anything time-sensitive.</li>
<li>The Ahrefs blog and the Moz blog, for tutorials. Remember the tool is the business.</li>
<li>SparkToro and similar research-led writers when you want audience and marketing criticism, not a tactic of the week.</li>
</ul>
<h2>How to read without collecting superstitions</h2>
<ol>
<li>Who wrote it, and what do they sell?</li>
<li>Is the claim sourced to documentation, a test with a method, or a vibe?</li>
<li>Could you repeat the test?</li>
<li>What would you do on your own site on Monday if the claim is true?</li>
</ol>
<div class="tip"><strong>Tip.</strong> Keep a note of three writers you trust to disagree with each other. A single feed turns into a single set of blind spots.</div>`
  },
  {
    slug: "small-business-digital-marketing",
    title: "How Small Businesses Benefit from Digital Marketing",
    description: "Small businesses use digital marketing to become findable, explain an offer, and see which messages lead to enquiries.",
    section: "marketing",
    hub: "/marketing/content-marketing/",
    tags: ["content-marketing", "marketing"],
    published: "2022-06-24",
    updated: "2026-12-12",
    excerpt: "One offer, one clear page, and one way to measure enquiries — before adding more channels.",
    summary: "Digital marketing helps a small business be found and chosen. The useful version starts with a clear offer and a page that matches how people search or ask.",
    figure: "A small business needs a findable offer more than a large stack of channels.",
    sources: [starter, helpful],
    related: ["what-is-seo", "choose-web-hosting", "google-ads-beginners"],
    body: `
<p class="note"><strong>About this guide.</strong> The first version of this article was published on 24 June 2022. It argued that small businesses become easier to find when they use digital marketing, and that direct contact with customers is part of the point. This update keeps that meaning. It does not repeat business results that were not documented.</p>
<h2>What “benefit” should mean</h2>
<p>For a small company, digital marketing is useful when a stranger can discover the offer, understand it, and take a next step you can count: a call, a form, a visit, a checkout. Awareness without a next step is just noise. A beautiful site nobody can find is unfinished. A busy ad account with no record of enquiries is unfinished too.</p>
<h2>Start narrower than a “full funnel”</h2>
<ol>
<li>Name one offer and who it is not for.</li>
<li>Publish one page that states the offer, the area you serve if you are local, and how to enquire.</li>
<li>Make the business name, phone, and hours consistent wherever they are listed.</li>
<li>Watch Search Console and the form inbox for a month before you add a second channel.</li>
</ol>
<h2>Channels that usually earn their place</h2>
<ul>
<li><strong>Organic search,</strong> when people already look for the service.</li>
<li><strong>A business profile,</strong> when the customer needs a nearby provider.</li>
<li><strong>Email,</strong> when you have permission and something to say after the first job.</li>
<li><strong>A small ads test,</strong> when you need enquiries before search demand is proven, with a budget you can lose.</li>
</ul>
<p>Social can show the work. It is a weak only-home for a business that also needs to be found a year later. Put the durable explanation on your site.</p>
<h2>Measurement a small team will actually do</h2>
<p>Count enquiries by source in a sheet if the analytics setup is shaky. Note which page or ad they named. Once a month, stop the activity that produced nothing and keep the one that produced conversations. That is less glamorous than a dashboard and more likely to change next month’s work.</p>
<div class="tip"><strong>Tip.</strong> If you want a format for this decision, use the <a href="/resources/marketing-strategy-template/">strategy template</a>. Fill it with your own facts.</div>`
  },
  {
    slug: "start-a-blog",
    title: "How to Start a Blog",
    description: "Start a blog by choosing a subject, a platform you can maintain, and a first set of useful pages.",
    section: "blogging",
    hub: "/blogging/start-a-blog/",
    tags: ["start-a-blog", "tips", "blogging"],
    published: "2026-12-12",
    updated: "2026-12-12",
    featured: 4,
    excerpt: "Purpose, domain, platform, and the first posts — without a promise that the blog will earn money.",
    summary: "A blog is a site you update on purpose. The launch is a handful of decisions and a handful of pages, not a rebrand every weekend.",
    figure: "A subject, a platform, and a first cluster of pages.",
    sources: [starter, { title: "WordPress.org", url: "https://wordpress.org/" }],
    related: ["choose-web-hosting", "wordpress-setup", "keyword-research"],
    body: `
<h2>Decide why the blog exists</h2>
<p>Write one sentence: who it helps, and what they can do after reading. “SEO for freelance designers who update their own sites” is a subject. “Make money online” is a mood. Money can be a later business model. It is a bad editorial brief for post one.</p>
<h2>Choose a name you can keep</h2>
<p>The domain should be readable aloud and available as a normal registration. Avoid a name that depends on a misspelling of another brand. You can start writing before the logo exists.</p>
<h2>Pick a platform you will still understand in a year</h2>
<p>WordPress is a common choice because you can move it and extend it. A hosted builder is reasonable if you want less maintenance and accept its limits. A static site fits a publication that is comfortable with a simple build step. The wrong choice is the one nobody on the team can update.</p>
<p>Hosting comes before the install. Read <a href="/articles/choose-web-hosting.html">how to choose web hosting</a> and compare types, not sponsored trophies.</p>
<h2>Publish a small cluster, not a single orphan</h2>
<ol>
<li>A homepage that says what the site is.</li>
<li>One foundational guide.</li>
<li>Two narrower pages that link to it and to each other.</li>
<li>An about page with a real person.</li>
<li>A contact method that reaches an inbox you open.</li>
</ol>
<h2>Set measurement on day one</h2>
<p>Search Console, a sitemap, and analytics. You will not have conclusions in a week. You will have a baseline, which is the point.</p>
<div class="note"><strong>Monetization later.</strong> Ads, affiliates, and products need an audience or a specific offer. Add them when you can describe the reader’s benefit and disclose the relationship. See <a href="/blogging/monetization/">blog monetization</a>.</div>`
  },
  {
    slug: "choose-web-hosting",
    title: "How to Choose Web Hosting",
    description: "Choose hosting by renewal price, backups, support, and how much server work you will do yourself.",
    section: "web",
    hub: "/web/hosting/",
    tags: ["hosting", "hosting-comparisons", "web"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Shared, managed WordPress, VPS, and cloud — compared as types, not as a fake ranking of brands.",
    summary: "The right host is the one whose limits, backups, and renewal price match the site you actually have. Brand league tables without a test are not a decision.",
    figure: "Compare hosting types with the same questions.",
    affiliate: "This guide does not contain affiliate links or paid rankings. If a future review adds a referral link, that page will say so beside the link. Always check the current price on the host’s site.",
    sources: [{ title: "Hosting comparisons on SEO Rank Guru", url: "https://seorankguru.com/web/hosting-comparisons/" }],
    related: ["wordpress-setup", "start-a-blog", "technical-seo-checklist"],
    body: `
<h2>What you are buying</h2>
<p>Hosting is rented computing for the site: disk, a way to serve pages, an SSL certificate in most modern plans, and some level of help when it breaks. Email may be included or may be a separate service. Do not assume.</p>
<h2>Compare types before brands</h2>
<div class="table-wrap"><table>
<thead><tr><th>Type</th><th>You manage</th><th>Fits</th><th>Main risk</th></tr></thead>
<tbody>
<tr><td>Shared</td><td>Little of the server</td><td>A first brochure or blog</td><td>Noisy neighbors, renewal jumps, slow support</td></tr>
<tr><td>Managed WordPress</td><td>Content more than the server</td><td>WordPress when you want updates handled</td><td>Plugin rules and a higher monthly cost</td></tr>
<tr><td>VPS</td><td>The operating system and the stack</td><td>A site that outgrew shared hosting and has an admin</td><td>Unpatched servers</td></tr>
<tr><td>Cloud</td><td>Depends how managed it is</td><td>Variable traffic or a setup shared plans block</td><td>Bills that scale, and complexity</td></tr>
</tbody>
</table></div>
<h2>Questions to ask every plan</h2>
<ul>
<li>What is the price on the renewal invoice, not the banner?</li>
<li>Where are backups stored, and have you restored one?</li>
<li>Which data-center region will the site use?</li>
<li>Who applies security updates?</li>
<li>What is the support channel at the hour you are awake?</li>
<li>Can you leave with your files and database?</li>
</ul>
<div class="note"><strong>Reviews.</strong> This site will not publish a “best host” list until a review can say what was tested. The standard is on the <a href="/web/hosting-reviews/">hosting reviews</a> hub. Affiliate links are not hidden inside comparisons.</div>
<h2>A reasonable default</h2>
<p>For a new WordPress blog with modest traffic, a current shared or managed WordPress plan is enough if backups and the renewal price are clear. Move to a VPS or cloud when you have a limit you can name — traffic, software, or control — and a person who will maintain it.</p>`
  },
  {
    slug: "wordpress-setup",
    title: "How to Set Up WordPress",
    description: "A first WordPress setup: HTTPS, permalinks, a quiet theme, one SEO plugin, and a backup.",
    section: "web",
    hub: "/web/wordpress/",
    tags: ["wordpress", "development", "web"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Install WordPress, then change the few settings that affect every future URL.",
    summary: "WordPress is ready to publish after a short setup. The settings that matter on day one are the site address, permalinks, discussion, and a backup you have tested.",
    figure: "Permalinks and HTTPS decide the shape of every URL.",
    sources: [{ title: "WordPress documentation", url: "https://wordpress.org/documentation/" }, starter],
    related: ["choose-web-hosting", "start-a-blog", "technical-seo-checklist"],
    body: `
<h2>Before the install</h2>
<p>You need a domain, a host that runs the current PHP versions WordPress supports, and HTTPS. Many hosts install WordPress for you. That is fine. Check that the install is on the hostname you intend to keep.</p>
<h2>Settings that are painful to change later</h2>
<ol>
<li><strong>Site address.</strong> Use the canonical https URL. Do not leave the site on a temporary host URL if the real domain is ready.</li>
<li><strong>Permalinks.</strong> Choose a structure based on the post name. The default plain URLs are hard to read and unnecessary for a publication.</li>
<li><strong>Discussion.</strong> Turn off comments until you are ready to moderate them, or keep them and check the queue. An unattended comment form fills with spam.</li>
<li><strong>Privacy.</strong> Publish a real privacy page if you collect email through forms.</li>
</ol>
<h2>Theme and plugins</h2>
<p>Use a maintained block theme you can read. Add plugins only for jobs you can name:</p>
<ul>
<li>Backups, stored off the server.</li>
<li>A redirect manager, once URLs start changing.</li>
<li>One SEO plugin if you want fields for titles and a sitemap. Rank Math and Yoast both do this job. You do not need both.</li>
<li>A cache or the host’s cache. Two caching layers that you do not understand will fight.</li>
</ul>
<div class="tip"><strong>Tip.</strong> Delete demo content and unused themes. They are clutter, and an unused theme can still need updates.</div>
<h2>After the first pages exist</h2>
<p>Create a menu, write the homepage, connect Search Console, and submit the sitemap the SEO plugin or WordPress exposes. Then stop configuring and publish the guide you started the site to write.</p>
<p>Security basics live in the <a href="/web/security/">website security</a> hub: updates, few admin users, and a backup restore you have tried once.</p>`
  },
  {
    slug: "google-ads-beginners",
    title: "Google Ads for Beginners",
    description: "Google Ads rents placement on Google. Learn campaigns, ad groups, and measurement before you raise a budget.",
    section: "marketing",
    hub: "/marketing/google-ads/",
    tags: ["google-ads", "marketing"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "The structure of a search campaign, and how it differs from SEO.",
    summary: "Google Ads is paid distribution. You can reach queries you do not rank for, and you pay for that access. The beginner skill is structure and measurement, not a secret bid.",
    figure: "Campaign, ad group, and ad — then a page that matches.",
    sources: [adsHelp, { title: "Google Ads policies", url: "https://support.google.com/adspolicy" }],
    related: ["small-business-digital-marketing", "what-is-seo", "keyword-research"],
    body: `
<h2>Ads are not SEO</h2>
<p>SEO earns unpaid listings. Google Ads buys placement under the rules and auctions of the ads system. Turning ads on does not improve organic rankings. Turning them off does not protect them. They share a results page and a need for relevant pages. They do not share a bill.</p>
<h2>The structure</h2>
<ul>
<li><strong>Account.</strong> Billing, access, and conversion settings.</li>
<li><strong>Campaign.</strong> Budget, location, and the network. A first campaign should usually be Search, in the places you actually serve.</li>
<li><strong>Ad group.</strong> A tight theme of queries.</li>
<li><strong>Ads and keywords.</strong> The words you target and the message you show. Match types control how close a query must be. Start tighter than you think.</li>
</ul>
<h2>The page has to match</h2>
<p>Sending a click to the homepage when the ad promised a specific service wastes money. The landing page should repeat the offer in honest language and make the next step visible. If the page is not ready, the campaign is not ready.</p>
<h2>Measurement before scale</h2>
<p>Define a conversion you care about: a submitted form, a call, a purchase. Check that it records once. Look at search terms, not only keywords, and negate queries you refuse to pay for. Google’s help center is the source for interface steps, because the buttons move.</p>
<div class="note"><strong>No profit claim.</strong> A well-structured account can still lose money if the offer, the margin, or the landing page is wrong. Set a ceiling you can afford while you learn.</div>`
  },
  {
    slug: "ai-tools-for-marketers",
    title: "AI Tools for Marketers",
    description: "How marketers can use ChatGPT, Claude, Gemini, and similar tools without publishing unchecked drafts.",
    section: "ai-search",
    hub: "/ai-search/ai-for-seo/",
    tags: ["ai", "tools", "automation", "ai-for-seo", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-12",
    excerpt: "Use assistants to draft and organize. Use sources and Search Console for anything a reader might rely on.",
    summary: "ChatGPT, Claude, and Gemini are general assistants. They help with outlines, rewrites, and classifying notes. They are not SEO platforms, and their drafts are not finished articles.",
    figure: "Draft with a model. Check with a source. Then publish.",
    affiliate: "This page does not rank AI products and does not use affiliate links. Names are examples of assistants readers ask about. Capabilities change with each release.",
    sources: [aiContent, helpful, { title: "Prompt library", url: "https://seorankguru.com/resources/prompt-library/" }],
    related: ["optimize-for-ai-search", "best-seo-tools", "seo-vs-aeo-geo"],
    body: `
<h2>What these tools are</h2>
<p>ChatGPT, Claude, and Gemini are conversational models from OpenAI, Anthropic, and Google. Each can draft, summarize, and transform text you provide. Some plans browse the web or connect to files. None of them is a substitute for Search Console, a crawler, or a citation you opened yourself.</p>
<p>Other categories readers ask about — AI writing suites, SEO add-ons, website builders, and automation tools — wrap similar models around a workflow. Judge the workflow, not the adjective “AI.”</p>
<h2>A workflow that survives contact with readers</h2>
<ol>
<li>Write the brief yourself: reader, question, sources, and what you refuse to claim.</li>
<li>Ask for an outline or a rewrite. The <a href="/resources/prompt-library/">prompt library</a> has starting points that demand a check pass.</li>
<li>Verify every factual sentence against a page you open.</li>
<li>Add an example, a limit, or a decision that came from you.</li>
<li>Publish under a named author with a date.</li>
</ol>
<div class="note"><strong>Google’s position.</strong> AI-generated text is not banned as a class. Content scaled to manipulate rankings is a spam issue. The practical line is whether the published page is helpful and accurate after editing.</div>
<h2>Where automation fits</h2>
<p>Good jobs: turning a brief into a checklist, grouping queries you already exported, reminding you that a hosting article is a year old. Bad jobs: unsupervised posting, invented testimonials, and “research” that is a model remembering a blog post from training.</p>
<h2>A buying rule</h2>
<p>Pay for a tool when it removes a repeated step you can describe. Do not pay for a score that promises visibility in AI answers. If the vendor cannot say which system they affect and what they measured, you are buying a story.</p>`
  }
];
