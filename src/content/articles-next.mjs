const starter = { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" };
const helpful = { title: "Creating helpful, reliable, people-first content — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" };
const searchConsole = { title: "Google Search Console", url: "https://search.google.com/search-console" };
const canonicalDoc = { title: "How to specify a canonical URL — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" };
const robotsDoc = { title: "Robots meta tag and X-Robots-Tag", url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag" };
const linksDoc = { title: "Link best practices — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable" };

export const nextArticles = [
  {
    slug: "how-google-search-works",
    title: "How Google Search Works",
    description: "Google discovers URLs, stores some of them, and then picks a result when someone searches. You can influence the first two steps. You cannot reserve the third.",
    section: "seo",
    hub: "/seo/fundamentals/",
    tags: ["fundamentals", "seo", "crawl"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "Crawl, index, and retrieval, in the order a page actually experiences them.",
    summary: "Google Search finds URLs, decides which ones to keep, and retrieves from that store when someone searches. This guide is the sequence, including where AI Overviews still depend on the same index.",
    figure: "Discover the URL, store it, then match it to a query.",
    sources: [starter, helpful, { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" }],
    related: ["what-is-seo", "technical-seo-checklist", "google-search-console"],
    body: `
<p>Google Search works in three moves. It discovers URLs, it keeps some of them, and it retrieves from that collection when a person searches. Rankings are the last move. A page that was never stored cannot win it.</p>
<h2>How does Google find a page?</h2>
<p>A crawler requests a URL and follows links it is allowed to follow. The usual doors are a link from a page it already knows, a sitemap you submitted, or a URL you inspected. A page with no links and no sitemap entry can sit unseen. A page blocked in robots.txt can be known as a URL and still be unread.</p>
<p>Start with the pages you actually want found. Link them from a hub, such as the <a href="/seo/">SEO pillar</a>, and list them in a sitemap of real URLs. The <a href="/seo/technical-seo/">technical SEO</a> guide is the pass-or-fail list for this step.</p>
<h2>What does indexing mean?</h2>
<p>Indexing means Google stored the URL and may use it later. Storage is a decision, not a receipt. A noindex tag, a duplicate that points elsewhere, or a page with nothing distinctive can stay out. Search Console’s coverage report is where you see that decision. A sitemap does not override it.</p>
<p>If the URL is excluded, fix the exclusion before you rewrite the headline. A better title on a page Google was told to skip changes nothing.</p>
<h2>How is a result chosen?</h2>
<p>When someone searches, Google looks through what it stored and picks pages that seem to answer that query. The exact weighting is not published. What you can see is the outcome: which queries showed your URL, and whether people clicked. That report lives in Search Console, not in a third-party score.</p>
<p>The query matters as much as the page. A definition, a comparison, and a procedure are different requests. <a href="/articles/keyword-research.html">Keyword research</a> is how you avoid giving one URL all three jobs.</p>
<h2>Where do AI Overviews fit?</h2>
<p>Google’s documentation says its generative features on Search are grounded in the same ranking systems. They retrieve pages from the index, then write an answer with links. If your URL was not stored, it is not source material for that answer. There is no separate submission for an Overview.</p>
<div class="table-wrap"><table>
<thead><tr><th>Stage</th><th>What you can change</th><th>What a score will not tell you</th></tr></thead>
<tbody>
<tr><td>Discovery</td><td>Links and a sitemap of real pages</td><td>Whether the crawler has visited yet</td></tr>
<tr><td>Indexing</td><td>noindex, canonicals, duplicates</td><td>A domain rating</td></tr>
<tr><td>Retrieval</td><td>A page that answers one query</td><td>A guaranteed position</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Can I pay Google to crawl faster?</summary><p>No. Search Console lets you request indexing for a URL you fixed. It is not a queue you can buy your way through.</p></details>
<details><summary>Does Google read JavaScript?</summary><p>It can render pages, and rendering costs it more work. If the words of the article are missing until a script runs, do not assume they were stored. View the page as text, or check the URL inspection’s rendered content.</p></details>
<details><summary>Is the index the same as the results page?</summary><p>No. The index is the store. The results page is a selection from that store for one query, in one moment, often personalized. A rank tracker samples that selection. It is not the store.</p></details>
</div>`
  },
  {
    slug: "internal-linking",
    title: "Internal Linking That Helps Readers",
    description: "Internal links are how you show which page is the parent and which question comes next. Add them where the reader needs the next page, not in a dump at the bottom.",
    section: "seo",
    hub: "/seo/on-page-seo/",
    tags: ["on-page-seo", "seo", "links"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "Link the next page in the sentence where the reader needs it, and give important URLs a parent.",
    summary: "An internal link tells a reader, and a crawler, which page should come next. This guide is the rule I use: one parent, a named anchor, and no orphan URL you hope will rank.",
    figure: "Every important URL needs a parent and a next step.",
    sources: [linksDoc, starter],
    related: ["on-page-seo", "what-is-seo", "technical-seo-checklist"],
    body: `
<p>Internal linking is the set of links from one page on your site to another. It is the map you fully control. A page that nothing of yours links to is an orphan. Crawlers can still be handed the URL in a sitemap, but a reader will not stumble onto it, and you have given Google a weak hint about which page matters.</p>
<h2>Where should the link sit?</h2>
<p>Put it in the sentence where the reader needs that page. “Canonicals are covered in technical SEO” is a link with a reason. A block of ten links labeled “related” with no reason is a sitemap pasted into the article. The <a href="/seo/">pillar pages</a> on this site are the map. Articles should point at the one next question, not at every page in the section.</p>
<p>The anchor should name the destination. “Click here” wastes the only words the reader uses to decide. It also wastes the words a crawler uses as a clue. You do not need to stuff the exact keyword. You need the phrase a person would say.</p>
<h2>What is a parent link?</h2>
<p>A parent is the broader page that should mention this one. A technical checklist belongs under <a href="/seo/technical-seo/">technical SEO</a>. A title-tag guide belongs under <a href="/seo/on-page-seo/">on-page SEO</a>. If you cannot name the parent, the new URL is probably a duplicate of a page you already have.</p>
<p>Make the link both ways when both pages help each other. The parent links down to the specific answer. The article links back up when the reader needs the wider map. One direction is enough when the child is a narrow aside the parent does not need to feature.</p>
<h2>Which links fail quietly?</h2>
<ul>
<li>Links to a URL that redirects twice. Point at the final address.</li>
<li>Links buried in a tab or a script a crawler may not treat as a normal link. Google’s link documentation wants an ordinary <code>a</code> href.</li>
<li>Sitewide footer links to every money page. They describe the template, not a recommendation.</li>
<li>Orphans you “will link later.” Later is how coverage reports fill up with discovered-but-unused URLs.</li>
</ul>
<div class="table-wrap"><table>
<thead><tr><th>Link</th><th>Use it</th><th>Skip it</th></tr></thead>
<tbody>
<tr><td>In a sentence</td><td>The next page answers the clause you just wrote</td><td>You are only trying to pass a keyword</td></tr>
<tr><td>From the parent hub</td><td>The child is a distinct question</td><td>The child repeats the parent’s opening</td></tr>
<tr><td>From the navigation</td><td>People need it on every visit</td><td>It is one article among dozens</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>How many internal links per page?</summary><p>As many as a reader would follow. A short definition might need two. A pillar might need a dozen, because it is the map. A quota is how pages grow a useless list.</p></details>
<details><summary>Do internal links replace backlinks?</summary><p>No. They tell your own site which URL is important. A reference from another site is a separate question, covered in <a href="/seo/link-building/">link building</a>. Do the internal link first. An orphan is a weak thing to pitch.</p></details>
<details><summary>Should every article link to the homepage?</summary><p>The logo already does. Another “home” link in the body does not explain the article. Link to the page that answers the next question.</p></details>
</div>`
  },
  {
    slug: "google-search-console",
    title: "How to Use Google Search Console",
    description: "Search Console shows which queries and pages Google actually used. Read coverage first, then queries, and do not treat a third-party rank chart as the same evidence.",
    section: "seo",
    hub: "/seo/reporting/",
    tags: ["reporting", "seo", "search-console"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "Coverage, queries, and the URL you changed. That is the report. The rest can wait.",
    summary: "Google Search Console is the record of how Google saw your site. This guide is the order I open it: can the URL be indexed, which queries showed it, and what I will not claim from a spike.",
    figure: "Coverage first, then the queries on the URL you changed.",
    sources: [searchConsole, { title: "Performance report — Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" }, starter],
    related: ["technical-seo-checklist", "what-is-seo", "keyword-research"],
    body: `
<p>Google Search Console is the tool that tells you what Google did with your site. It is not a rank tracker and it is not analytics. It answers two questions that nothing else answers as directly: is this URL eligible to be stored, and which queries showed it.</p>
<h2>What should you open first?</h2>
<p>Open the page indexing report, not the performance chart. If the URLs you care about are excluded, the performance chart is a history of other pages. Fix an accidental noindex, a canonical that points at the wrong host, or a soft 404 before you celebrate a click.</p>
<p>The <a href="/resources/seo-audit-checklist/">audit checklist</a> uses this order on purpose. <a href="/seo/technical-seo/">Technical SEO</a> is the fix once the report names the exclusion.</p>
<h2>How do you read the performance report?</h2>
<p>Filter to the page you changed, then look at queries. Impressions mean the URL was shown. Clicks mean someone chose it. A query with impressions and no clicks is often a title that promised the wrong thing, which is a writing problem, not a “ranking drop.”</p>
<p>Compare a long window. A three-day chart after you publish will scare you or flatter you for no reason. Indexing and demand do not settle over a weekend.</p>
<h2>What should you stop exporting?</h2>
<p>Stop exporting the whole site’s average position and calling it the result of one task. Average position mixes branded queries, old pages, and the URL you touched. Annotate the date, name the URL, and say whether its queries moved. <a href="/seo/reporting/">SEO reporting</a> is that note. Search Console is the source.</p>
<div class="table-wrap"><table>
<thead><tr><th>Report</th><th>Use it to decide</th><th>Do not use it to claim</th></tr></thead>
<tbody>
<tr><td>Page indexing</td><td>Whether the URL can be stored</td><td>That a sitemap forced the index</td></tr>
<tr><td>Performance, filtered to one page</td><td>Which queries showed that URL</td><td>That the whole site “grew 20%”</td></tr>
<tr><td>URL inspection</td><td>What Google saw on one address</td><td>A live rank for every city</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Do I need a paid SEO tool if I have Search Console?</summary><p>Not at the start. Search Console is the record of your own site. A paid suite helps when you need an estimate about queries you have never been shown. <a href="/seo/seo-tools/">SEO tools</a> is that choice.</p></details>
<details><summary>Why does Search Console disagree with analytics?</summary><p>They count different events. Search Console counts search appearances and search clicks. Analytics counts visits from many sources, with its own filters. Keep the columns apart.</p></details>
<details><summary>How often should I request indexing?</summary><p>After you fix a URL that was excluded or substantially changed. Requesting indexing every day does not create a crawl budget you control.</p></details>
</div>`
  },
  {
    slug: "canonicals-and-duplicates",
    title: "Canonicals and Duplicate URLs",
    description: "A canonical tells Google which URL is the one you want stored when several addresses show the same page. Pick one host, one path, and point the copies at it.",
    section: "seo",
    hub: "/seo/technical-seo/",
    tags: ["technical-seo", "seo", "canonical"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "One preferred URL. Everything else should agree with it, or get out of the index.",
    summary: "Duplicate URLs split one page across several addresses. A canonical is how you name the address you want kept. This guide is the decision, not a plugin toggle.",
    figure: "One host, one path, and copies that point at it.",
    sources: [canonicalDoc, robotsDoc, starter],
    related: ["technical-seo-checklist", "on-page-seo", "what-is-seo"],
    body: `
<p>A canonical is the URL you want Google to treat as the main copy when the same content is available at more than one address. HTTP and HTTPS, a trailing slash and none, a parameter that only sorts a list: each pair is two URLs until you pick one. Google may choose for you if you do not. Its choice is not always the one printed on your business card.</p>
<h2>How do you choose the preferred URL?</h2>
<p>One hostname, HTTPS, and a path a person can read. Use that form in the navigation, in the sitemap, and in internal links. The copies should either redirect once to it, or carry a canonical link element that names it. Doing both is fine when the redirect is for humans and the element is for copies you cannot redirect, such as a filtered view you still want people to use.</p>
<p>Do not canonicalize every blog post to the homepage. That tells Google the article is a copy of the home page. It is the fastest way to empty an index. <a href="/seo/technical-seo/">Technical SEO</a> treats a wrong canonical as a blocker, ahead of any title rewrite.</p>
<h2>When is a page a duplicate?</h2>
<p>When a reader would not notice which URL they landed on. Printer versions, tag archives that repeat the same posts, and product URLs that only change a sort order are duplicates. Two articles that share a topic but answer different questions are not. Merge the first kind. Keep the second, and link them. <a href="/articles/internal-linking.html">Internal linking</a> is how the second kind stays distinct.</p>
<p>Shops hit this hardest. <a href="/seo/ecommerce-seo/">Ecommerce SEO</a> is the index decision for filters. The mechanism is still the one on this page.</p>
<h2>What should you check after a migration?</h2>
<p>Request the old URL. It should redirect once to the new one. Request the new URL. It should return 200 and name itself as canonical. Open Search Console after the move and look for “Duplicate, Google chose different canonical than user.” That line means your hint and Google’s choice disagree. Fix the hint or the links. Do not publish a third copy.</p>
<div class="table-wrap"><table>
<thead><tr><th>Situation</th><th>Prefer</th><th>Avoid</th></tr></thead>
<tbody>
<tr><td>HTTP and HTTPS both respond</td><td>One redirect to HTTPS</td><td>Two live hosts</td></tr>
<tr><td>The same article at two paths</td><td>One 200, one redirect or canonical</td><td>Two indexable copies</td></tr>
<tr><td>A sort or filter URL</td><td>Canonical to the clean category, or noindex</td><td>A sitemap full of every combination</td></tr>
<tr><td>A moved site</td><td>One hop to the new URL</td><td>A chain, or a hop to the homepage</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Does a canonical guarantee Google will obey it?</summary><p>No. It is a strong hint. Links and redirects that point elsewhere can overrule it. Inspect the URL if the report says Google chose another address.</p></details>
<details><summary>Should I noindex duplicates instead?</summary><p>Use noindex when the URL should not appear at all, and a canonical when the URL is a copy of one you do want stored. Noindex on the only copy of a page removes it. Canonical on a unique page pointed at a different page can remove it too.</p></details>
<details><summary>Where do I put the tag?</summary><p>In the HTML head of the copy, naming the preferred absolute URL. A plugin can write it. You still have to look at one copy and one preferred URL and see that they agree.</p></details>
</div>`
  },
  {
    slug: "title-tags",
    title: "How to Write a Title Tag",
    description: "A title tag is the promise of the page. Match it to the question the URL answers, keep it specific, and do not stack synonyms to chase a keyword.",
    section: "seo",
    hub: "/seo/on-page-seo/",
    tags: ["on-page-seo", "seo", "titles"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "The title is the promise. If the page does not keep it, the wording was wrong.",
    summary: "A title tag tells a searcher what this URL will do for them. This guide is a writing rule: one promise, the same promise as the H1, and no synonym pile.",
    figure: "One promise in the title, kept by the first paragraph.",
    sources: [starter, helpful, searchConsole],
    related: ["on-page-seo", "keyword-research", "internal-linking"],
    body: `
<p>A title tag is the promise shown in a browser tab and, often, as the blue link in search. Write it for the person who has to decide whether to click. Google rewrites titles it considers unhelpful, so a title stuffed with synonyms is not a clever trick. It is a title you may not get to keep.</p>
<h2>What should the title and the page share?</h2>
<p>The same job. If the title says “how Google Search works,” the first paragraph should say how it works. If the title says “best hosting,” the page should compare hosts you actually tested. This site’s hosting pages refuse that second title, because we will not invent a winner. The title has to be a promise the body keeps.</p>
<p><a href="/seo/on-page-seo/">On-page SEO</a> puts this first in the edit order. <a href="/articles/keyword-research.html">Keyword research</a> only chooses which promise deserves a URL. It does not ask you to paste the query into every slot.</p>
<h2>How long is long enough?</h2>
<p>Long enough to be specific, short enough that the promise survives in a narrow result. There is no character count that rankings require. A title cut off mid-word is a writing failure. A title that fits and says nothing is also a failure. Name the task or the question, then the boundary if the page has one: “for a new site,” “without a paid tool.”</p>
<p>Put the site name at the end if you add it, so the unique words come first. Repeating the site name in the middle pushes the promise off the link.</p>
<h2>What does a bad title cost?</h2>
<p>Impressions without clicks, which you can see by filtering <a href="/articles/google-search-console.html">Search Console</a> to that page. Or clicks from the wrong people, who leave because the page was a different job. I would change the title before I change the article when the query and the page already agree and the link does not.</p>
<div class="table-wrap"><table>
<thead><tr><th>Title</th><th>Why it fails</th><th>A usable version</th></tr></thead>
<tbody>
<tr><td>SEO | SEO Services | Best SEO 2026</td><td>Three promises, none of them a page</td><td>What is SEO?</td></tr>
<tr><td>Welcome to our blog</td><td>The searcher learns nothing</td><td>How to start a blog</td></tr>
<tr><td>The ultimate guide to everything about links</td><td>Too wide to keep</td><td>Internal linking that helps readers</td></tr>
</tbody>
</table></div>
<div class="tip"><strong>Meta descriptions.</strong> Write one as the snippet you would like shown. Google often writes its own. Do not treat the description as a ranking lever, and do not copy the title into it.</div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Should the title and the H1 match?</summary><p>They should make the same promise. They do not have to be character-for-character identical. If they describe different pages, one of them is wrong.</p></details>
<details><summary>Do I need the keyword at the front?</summary><p>Lead with the words that tell the truth about the page. If that phrase is the query, it will be near the front without a rule. Forcing it into an ungrammatical title is how rewrites happen.</p></details>
<details><summary>Can a plugin write titles for me?</summary><p>It can fill a pattern, such as the post name plus the site name. It cannot tell whether the promise is honest. Read the title on the page you are about to publish.</p></details>
</div>`
  },
  {
    slug: "robots-txt",
    title: "How to Use robots.txt",
    description: "robots.txt tells crawlers which paths they may fetch. It does not remove a page from the index, and a careless Disallow can hide the pages you wanted found.",
    section: "seo",
    hub: "/seo/technical-seo/",
    tags: ["technical-seo", "seo", "robots"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "Allow the pages you want stored. Do not use robots.txt as a noindex switch.",
    summary: "A robots.txt file is a crawl instruction, not a ranking file and not a privacy lock. This guide is what to allow, what a Disallow actually does, and the mistakes that hide a whole site.",
    figure: "Block a path only when you can say why a crawler should not fetch it.",
    sources: [
      { title: "Robots.txt introduction — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro" },
      { title: "Robots meta tag and X-Robots-Tag", url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag" }
    ],
    related: ["technical-seo-checklist", "canonicals-and-duplicates", "xml-sitemaps"],
    body: `
<p>robots.txt is a text file at the root of your host that tells cooperating crawlers which paths they may request. Google treats it as a crawl rule. It is not a way to drop a URL from the index, and it is not a lock. Anyone can open the file. A page you need kept out of search should use a noindex tag that Google is allowed to see.</p>
<h2>What should a small site put in the file?</h2>
<p>Often, almost nothing. Allow the public site. Disallow paths that are not pages: an admin screen, a search result that multiplies into endless URLs, or a script directory. If you cannot say why a crawler should skip a path, do not disallow it. The <a href="/seo/technical-seo/">technical SEO</a> hub treats a wrong Disallow as a blocker, ahead of any wording change.</p>
<p>After a redesign, open the live file. Staging rules get copied more often than people admit. A leftover <code>Disallow: /</code> means Google may stop fetching the site you just launched.</p>
<h2>Why is Disallow the wrong tool for noindex?</h2>
<p>If Google cannot fetch the page, it cannot see a noindex tag inside it. The URL can remain known from links, and it can still appear with a snippet Google assembled from elsewhere. To keep a page out, let Google fetch it and send noindex, or return a status that means the page is gone. <a href="/articles/canonicals-and-duplicates.html">Canonicals</a> are a third case: the URL is a copy of one you do want stored.</p>
<div class="table-wrap"><table>
<thead><tr><th>You want</th><th>Use</th><th>Do not use</th></tr></thead>
<tbody>
<tr><td>Crawlers to skip a utility path</td><td>Disallow that path</td><td>A sitewide disallow</td></tr>
<tr><td>A page out of the index</td><td>noindex, on a page Google can fetch</td><td>Disallow on that page</td></tr>
<tr><td>One preferred copy</td><td>A canonical or one redirect</td><td>robots.txt as a duplicate filter</td></tr>
<tr><td>The public guides crawled</td><td>Allow, plus links and a sitemap</td><td>Hope, with an empty or broken file</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Does robots.txt affect rankings?</summary><p>Only by deciding what gets fetched. A blocked page cannot be understood. An allowed page is not rewarded for having a tidy robots file.</p></details>
<details><summary>Should I list every AI crawler?</summary><p>Only if you have a policy about those bots and you know the token they publish. Guessing user-agent names does not create a strategy. Do not block Googlebot because you were trying to block something else.</p></details>
<details><summary>Where does the sitemap line belong?</summary><p>You may point at your sitemap from robots.txt. That line is a hint. It does not index the URLs. <a href="/articles/xml-sitemaps.html">XML sitemaps</a> are the separate decision about which URLs deserve to be listed.</p></details>
</div>`
  },
  {
    slug: "xml-sitemaps",
    title: "What to Put in an XML Sitemap",
    description: "An XML sitemap is a list of canonical URLs you want considered. It is a hint. It should not contain redirects, noindex pages, or every filter your shop can generate.",
    section: "seo",
    hub: "/seo/technical-seo/",
    tags: ["technical-seo", "seo", "sitemap"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "List the URLs you want stored. Leave out the copies, the errors, and the pages you marked noindex.",
    summary: "A sitemap tells Google which URLs you consider real. This guide is the inclusion rule: one canonical, indexable address per page, and nothing you would be embarrassed to see stored.",
    figure: "A sitemap is a short list of URLs you would want in the index.",
    sources: [
      { title: "Sitemaps overview — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" },
      { title: "Google Search Console", url: "https://search.google.com/search-console" }
    ],
    related: ["robots-txt", "canonicals-and-duplicates", "google-search-console"],
    body: `
<p>An XML sitemap is a list of URLs you are willing to have considered for indexing. Google calls it a hint. Submitting the file does not force those URLs into the index, and leaving a URL out does not forbid indexing if other links point at it. The file is still worth getting right, because a messy list asks Google to spend attention on addresses you do not want.</p>
<h2>Which URLs belong on the list?</h2>
<p>The canonical URL, returning 200, with no noindex, for a page you hope will be stored. One address per page. Use the same host you use in the navigation. If the article lives at HTTPS with a trailing slash, do not also list the HTTP version, the slashless version, and a parameter copy.</p>
<p>Leave out redirects, 404s, thank-you pages, internal search results, and tag archives that only repeat other posts. A shop should not list every sort and filter. <a href="/seo/ecommerce-seo/">Ecommerce SEO</a> is that index decision. The sitemap should follow it, not invent a second one.</p>
<h2>How do you know the file is lying?</h2>
<p>Open it. Click five URLs. Each should be the page you meant, not a redirect and not a soft 404. In Search Console, look at the sitemap report for errors and for URLs that were excluded. A file that “submits successfully” can still be full of pages you marked noindex. Success means the file was read.</p>
<p><a href="/articles/google-search-console.html">Search Console</a> is where that report lives. <a href="/articles/robots-txt.html">robots.txt</a> can point at the sitemap. Neither file repairs a URL that should not exist.</p>
<div class="table-wrap"><table>
<thead><tr><th>URL state</th><th>In the sitemap?</th></tr></thead>
<tbody>
<tr><td>200, canonical, indexable, worth showing</td><td>Yes</td></tr>
<tr><td>Redirects to another URL</td><td>No. List the target.</td></tr>
<tr><td>noindex or a utility page</td><td>No</td></tr>
<tr><td>A filter that only reorders a category</td><td>No</td></tr>
<tr><td>An old URL you have replaced</td><td>No. Redirect it, and list the new one.</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Do I need a sitemap on a 20-page site?</summary><p>It still helps you see your own list. Internal links matter more. A sitemap will not rescue pages that nothing links to, which is why <a href="/articles/internal-linking.html">internal linking</a> comes before a bigger file.</p></details>
<details><summary>Should lastmod be today’s date on every URL?</summary><p>No. Set it when the content actually changed. A plugin that stamps every URL nightly teaches Google to ignore the field.</p></details>
<details><summary>How many sitemap files are normal?</summary><p>One is enough until the list is huge. Splitting by type can make the report easier to read. Splitting does not create rankings.</p></details>
</div>`
  },
  {
    slug: "image-seo",
    title: "How to Optimize Images for Search",
    description: "Use an image that adds something the text does not, describe it in the alt text, and ship a file small enough to load. Do not paste keywords into the file name and call that optimization.",
    section: "seo",
    hub: "/seo/on-page-seo/",
    tags: ["on-page-seo", "seo", "images"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "Alt text describes the image. Compression makes it load. Keywords in the file name are not the job.",
    summary: "Image SEO is three decisions: does this picture help the page, can a person who cannot see it understand it, and is the file heavier than the point it makes.",
    figure: "A useful image, a true alt, and a file that is not a camera original.",
    sources: [
      { title: "Google Images SEO best practices", url: "https://developers.google.com/search/docs/appearance/google-images" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ],
    related: ["on-page-seo", "title-tags", "technical-seo-checklist"],
    body: `
<p>Image optimization for search means the picture belongs on the page, the alt text says what the picture shows, and the file is small enough that the page still loads. It does not mean renaming a stock photo with every variant of a keyword. Google Images can rank an image. The page around it still has to be a page someone wanted.</p>
<h2>When should you add an image at all?</h2>
<p>When it carries information the paragraph does not: a diagram, a screenshot of the step, a photo of the thing you are describing. A decorative banner that repeats the headline does not need a keyword alt. An empty alt is honest for decoration. A paragraph of keywords in the alt is not a description. It is the same stuffing people used to put in titles, which <a href="/articles/title-tags.html">title tags</a> already refuse.</p>
<p>Write the alt as you would describe the image on a phone call. “Chart of crawl, index, and retrieval” is useful. “SEO SEO services best SEO image” is not.</p>
<h2>What makes a file too heavy?</h2>
<p>A camera original pasted into a blog post. Resize to the width the layout actually displays, compress it, and prefer a modern format your pages already use. A perfect lab score is not the goal. A reader waiting on a three-megabyte hero is. <a href="/web/performance/">Website speed</a> is the wider pass. Images are usually the first bytes you can cut without touching the template.</p>
<p>Give the file a plain name before upload if the name would otherwise be a camera code. The name can match the subject. It does not need to be a sentence of keywords.</p>
<h2>What about text baked into pictures?</h2>
<p>If the only copy of the steps is inside a screenshot, a crawler and a screen reader both miss it. Repeat the steps in HTML. Use the image as proof, not as the article. The same rule applies to infographics that exist so you can rank without writing the page.</p>
<div class="table-wrap"><table>
<thead><tr><th>Image</th><th>Alt text</th><th>File</th></tr></thead>
<tbody>
<tr><td>A diagram that teaches</td><td>What the diagram shows</td><td>Sized to the column</td></tr>
<tr><td>A screenshot of a step</td><td>Which step, and the result on screen</td><td>Cropped to the relevant window</td></tr>
<tr><td>A decorative shape</td><td>Empty</td><td>Tiny, or CSS instead</td></tr>
<tr><td>A keyword collage</td><td>Do not publish it</td><td>Do not upload it</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Do images help a page rank?</summary><p>They help when they make the page clearer. They do not add a ranking bonus for existing. A page of stock photos around thin text is still thin.</p></details>
<details><summary>Should every image have a caption?</summary><p>When the caption adds a fact the alt should not have to carry, such as a date or a source. Do not repeat the alt in a caption for the sake of a plugin score.</p></details>
<details><summary>Can I lazy-load images?</summary><p>Yes for images below the first screen. Do not lazy-load the one image that is the point of the page if that delay hides it from the first view. Check the result on a phone.</p></details>
</div>`
  },
  {
    slug: "redirects",
    title: "How to Redirect Old URLs",
    description: "When a URL changes, send people and crawlers to the new address in one hop. Do not point every retired page at the homepage, and do not stack redirects into a chain.",
    section: "seo",
    hub: "/seo/technical-seo/",
    tags: ["technical-seo", "seo", "redirects"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "One hop to the closest living page. A homepage dump throws away the query.",
    summary: "A redirect is how an old URL keeps its promise. This guide covers one hop, the right destination, and the homepage shortcut that looks tidy and loses the visitor.",
    figure: "Map each retired URL to the page that still answers that query.",
    sources: [
      { title: "Redirects and Google Search", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
      { title: "Site moves with URL changes — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" }
    ],
    related: ["canonicals-and-duplicates", "google-search-console", "internal-linking"],
    body: `
<p>A redirect sends a request from an old URL to a URL that still answers it. Use one when you rename a page, merge two pages, or move a site. The person who clicked an old result should land on the closest living page, once. A chain of three hops and a bounce to the homepage are how migrations lose both readers and the queries those URLs had earned.</p>
<h2>Which destination is honest?</h2>
<p>The page that still does the old URL’s job. If you folded two articles into one, point both old addresses at that one. If you deleted a product, point at the category only when the category is a fair substitute. If nothing replaced it, a 404 or 410 is more honest than a redirect to the homepage. The homepage did not answer their query. <a href="/articles/canonicals-and-duplicates.html">Canonicals</a> are for copies that stay online. Redirects are for addresses you are retiring.</p>
<p>Use a permanent redirect for a move you mean to keep. A temporary redirect says the old URL may return. Do not use a temporary code as a permanent site move because a plugin defaulted to it.</p>
<h2>How do you avoid a chain?</h2>
<p>Write the rule from the original URL to the final URL. If A already redirects to B and you move B to C, change A so it goes to C, and keep B going to C. Crawlers may follow a short chain, but each extra hop is a place to break, and internal links should not rely on it. <a href="/articles/internal-linking.html">Internal links</a> should use the final address so new pages never learn the old one.</p>
<p>Before launch, list every URL that has impressions or links. That list is the redirect map. <a href="/resources/website-launch-checklist/">The launch checklist</a> starts with it. After launch, inspect a sample in <a href="/articles/google-search-console.html">Search Console</a> and request the old URL yourself.</p>
<div class="table-wrap"><table>
<thead><tr><th>Change</th><th>Redirect to</th><th>Not to</th></tr></thead>
<tbody>
<tr><td>Renamed article</td><td>The new URL of that article</td><td>The blog index</td></tr>
<tr><td>Two pages merged</td><td>The surviving page</td><td>Whichever URL sorted first</td></tr>
<tr><td>Removed page with no successor</td><td>A 404 or 410</td><td>The homepage</td></tr>
<tr><td>HTTP to HTTPS</td><td>The same path on HTTPS</td><td>The HTTPS homepage for every path</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Do redirects pass the old page’s rankings?</summary><p>They help Google associate the old address with the new one. They do not guarantee the new page keeps every query. The new page still has to deserve those queries.</p></details>
<details><summary>How long should I keep a redirect?</summary><p>At least as long as people and other sites still use the old URL. For a site move, that is a long time. Removing redirects after a month because the list looks untidy is how old links start 404ing.</p></details>
<details><summary>Can I redirect with a plugin and also with the host?</summary><p>Pick one place so you can see the whole map. Two systems that both redirect the same path are how loops appear.</p></details>
</div>`
  },
  {
    slug: "update-old-content",
    title: "When to Update an Old Page",
    description: "Update a page when a fact, a step, or the query it serves has changed. Do not stamp a new date on an untouched article, and do not publish a second URL for the same question.",
    section: "seo",
    hub: "/blogging/content-strategy/",
    tags: ["content-strategy", "seo", "updates"],
    published: "2026-12-14",
    updated: "2026-12-14",
    index: true,
    excerpt: "Change the page when the claim changed. A fresh date on the same paragraph is not an update.",
    summary: "An old URL is often the right place to fix a fact. This guide is the choice between editing the page you have, redirecting it, or writing a new one for a genuinely different question.",
    figure: "Edit the URL that already answers the question. Do not clone it.",
    sources: [
      { title: "Creating helpful, reliable, people-first content — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { title: "Google Search Console", url: "https://search.google.com/search-console" }
    ],
    related: ["title-tags", "keyword-research", "redirects"],
    body: `
<p>Update a page when something a reader would rely on is no longer true: a step, a price, a policy, a product name, or the question the page claims to answer. Change the date when you changed the claim. A plugin that refreshes the timestamp overnight is not maintenance. It is a false alibi.</p>
<h2>When is the old URL the right place?</h2>
<p>When the query is the same and the answer needs a correction. That URL may already earn impressions. Editing it keeps the links, the history, and the reader who bookmarked it. Publishing “the same guide, 2026 edition” at a new address splits the query in two and leaves the stale page in the index. If the old page must die, <a href="/articles/redirects.html">redirect it</a> to the survivor. Do not leave both live.</p>
<p>Look at the queries in <a href="/articles/google-search-console.html">Search Console</a> before you decide the page is “old.” A quiet URL that still matches its query needs a fact check, not a rewrite into a different topic. A URL that earns impressions for a question it does not answer needs a new promise, which may mean a new <a href="/articles/title-tags.html">title</a> or a different page.</p>
<h2>What counts as a real edit?</h2>
<p>A sentence you would be willing to date. Remove a step that the interface no longer has. Replace a citation that now points at a deleted document. Add the limit you learned after publishing. Cut the intro that only says the topic is important. If the diff is a synonym swap so a tool score goes up, you did not update the page.</p>
<p><a href="/blogging/content-strategy/">Content strategy</a> should leave room for this work. A calendar that only counts new URLs produces a site that contradicts itself. The <a href="/content-updates/">content update policy</a> on this site is the public version of that habit.</p>
<div class="table-wrap"><table>
<thead><tr><th>What changed</th><th>Do</th><th>Do not</th></tr></thead>
<tbody>
<tr><td>A fact or a step</td><td>Edit the existing URL and the date</td><td>Stamp the date and leave the fact</td></tr>
<tr><td>The query is different</td><td>A new URL, and a link between them</td><td>Bend the old page until the title lies</td></tr>
<tr><td>Two URLs answer one query</td><td>Keep the better one and redirect the other</td><td>Refresh both and hope</td></tr>
<tr><td>Nothing material</td><td>Leave it</td><td>Call a comma change an update</td></tr>
</tbody>
</table></div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>How often should every page be updated?</summary><p>There is no schedule that rankings require. Check pages that cite prices, policies, or product steps when those things move, and check pages that earn queries a few times a year. A weekly rewrite of a stable definition is churn.</p></details>
<details><summary>Will Google reward a new date?</summary><p>Not as a trick. Freshness matters when the query expects current information. A definition of a stable idea does not become more useful because the timestamp moved.</p></details>
<details><summary>Should I add a changelog?</summary><p>Yes when a reader needs to know what moved, especially on a procedural page. A hidden log that only exists for a crawler is unnecessary. Say what changed in a sentence if the change would surprise someone who read the old version.</p></details>
</div>`
  }
];
