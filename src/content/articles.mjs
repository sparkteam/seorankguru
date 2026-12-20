import { nextArticles } from "./articles-next.mjs";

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
    updated: "2026-12-14",
    index: true,
    featured: 1,
    excerpt: "A plain explanation of crawl, index, and rank — and a first-month plan that does not promise positions.",
    summary: "Search engine optimization is how you make a website eligible to be found for queries it truly answers. This guide explains the moving parts and a sensible order of work.",
    figure: "Crawl, then index, then a page that matches the query.",
    sources: [starter, helpful, searchConsole, aiGuide],
    related: ["how-google-search-works", "on-page-seo", "technical-seo-checklist", "google-search-console"],
    body: `
<p>SEO is the work of making a useful page crawlable, worth storing, and a fair match for the query it actually answers. The usual goal is unpaid visits from search results, often called organic traffic. It is not a switch that forces a ranking. Other sites answer the same question, ranking systems change, and a careful page can still sit below a source readers already trust.</p>
<p class="note"><strong>About this guide.</strong> An earlier article, “What is SEO,” was published on this site on 24 January 2023. The full original text is not on the live site. This is a new guide on the same subject.</p>
<h2>What has to happen before a ranking?</h2>
<ol>
<li><strong>Crawl.</strong> A crawler requests the URL and follows links. A page blocked in <a href="/articles/robots-txt.html">robots.txt</a>, stuck in a redirect loop, or linked from nowhere may never be fetched.</li>
<li><strong>Index.</strong> The system stores the URL if it is worth keeping. A noindex tag, a duplicate, or a thin page can stay out. A <a href="/articles/xml-sitemaps.html">sitemap</a> is only a hint about which URLs you want considered.</li>
<li><strong>Rank.</strong> For a query, the system picks indexed pages that seem relevant and useful. The title, the page, the links, and the query all play a part. The formula is not published.</li>
</ol>
<p>Google’s SEO Starter Guide is the public introduction. <a href="/articles/how-google-search-works.html">How Google Search works</a> is the longer version of those three jobs. Read both beside this page, not instead of the docs.</p>
<h2>Which parts can you actually change?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Part</th><th>You control</th><th>You do not control</th><th>Start here</th></tr></thead>
<tbody>
<tr><td>Technical SEO</td><td>Status codes, sitemaps, canonicals, HTTPS</td><td>How often a crawler returns</td><td><a href="/articles/technical-seo-checklist.html">Technical checklist</a></td></tr>
<tr><td>On-page SEO</td><td>Titles, headings, the answer, internal links, media</td><td>The next query a person types</td><td><a href="/articles/on-page-seo.html">On-page SEO</a></td></tr>
<tr><td>Off-page SEO</td><td>A page worth citing, and a normal request</td><td>Whether another site links</td><td><a href="/articles/what-is-off-page-seo.html">Off-page SEO</a></td></tr>
</tbody>
</table></div>
<h2>What should the first month look like?</h2>
<ol>
<li>Write one audience and one subject in a sentence.</li>
<li>Verify the site in <a href="/articles/google-search-console.html">Search Console</a> and in Bing Webmaster Tools.</li>
<li>Make the important URLs return 200, use HTTPS, and sit in the navigation or a hub.</li>
<li>Publish a few pages that each answer one question. If two drafts answer the same question, publish one and redirect the extra URL.</li>
<li>Write <a href="/articles/title-tags.html">titles</a> that say what the page is.</li>
<li>After a few weeks, read the queries. Improve the page that is almost relevant before you invent a new URL.</li>
</ol>
<h2>What should you ignore at the start?</h2>
<ul>
<li>Guaranteed page-one offers.</li>
<li>Keyword-density targets.</li>
<li>Buying links.</li>
<li>A large tool subscription before Search Console is installed.</li>
<li>A service that treats an AI citation as something you can demand. Google’s own guide says generative features on Search are still SEO.</li>
</ul>
<h2>Questions people ask first</h2>
<div class="faq">
<details><summary>How long does SEO take?</summary><p>A new page can be crawled quickly and still take months to earn steady visits. A technical fix can show up in a coverage report sooner than a rewrite shows up in rankings. Treat the work as ongoing.</p></details>
<details><summary>Is SEO dead because of AI answers?</summary><p>No. Google’s documentation says those Search features rely on core ranking systems and indexed pages. The display changed. The need for a crawlable, useful page did not.</p></details>
<details><summary>Do I need a tool on day one?</summary><p>Search Console, yes. A paid suite, no. Add a crawler when you can no longer open every important URL yourself.</p></details>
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
    updated: "2026-12-14",
    index: true,
    featured: 5,
    excerpt: "One URL, one job: title, headings, links, and media that answer the query someone typed.",
    summary: "On-page SEO is the work on a single URL you control. This guide is the order: intent, title, headings, links, and images — and the parts that belong to technical SEO instead.",
    figure: "One URL, one intent, one clear title.",
    sources: [starter, helpful, { title: "Influencing title links — Google Search Central", url: "https://developers.google.com/search/docs/appearance/title-link" }],
    related: ["title-tags", "image-seo", "internal-linking", "keyword-research"],
    body: `
<p>On-page SEO is the set of changes on a URL you control so that URL answers one query. The title, the H1, the order of the sections, the links to your other pages, and the images all sit here. A link from someone else’s site is off-page. A robots rule that blocks the URL is technical. The split is practical: if you can fix it by editing this page, it is on-page.</p>
<p class="note"><strong>About this guide.</strong> A shorter on-page article has lived on this site, and an earlier WordPress article, “What is On-Page SEO?”, was dated 5 November 2023. The full old text was not recoverable. This version keeps that subject and adds the decisions the short page skipped.</p>
<h2>Which job is this URL for?</h2>
<p>Read the query as a job. “What is on-page SEO?” wants a definition. “On-page SEO checklist” wants steps. “On-page SEO services” wants a provider. One page can mention a neighbor. It should win the job it chose. If two drafts would satisfy the same person, publish one. <a href="/articles/keyword-research.html">Keyword research</a> is how you notice that collision before you create the second URL.</p>
<p>Look at the current results only to see the format readers already accept: a definition, a tutorial, a comparison, or a product page. Match the format when it is what the reader needs. Do not copy the pages.</p>
<h2>What do you edit, and what do you leave alone?</h2>
<div class="table-wrap"><table>
<thead><tr><th>On this URL</th><th>The job</th><th>A common waste of time</th></tr></thead>
<tbody>
<tr><td>Title and H1</td><td>Promise the same page</td><td>A stack of synonyms, or a title that describes a different article</td></tr>
<tr><td>Opening paragraph</td><td>Answer the question</td><td>Three sentences about why the topic is important</td></tr>
<tr><td>H2s</td><td>The next questions a serious reader has</td><td>Headings that repeat the keyword and add nothing</td></tr>
<tr><td>Internal links</td><td>The next page they need</td><td>A footer dump of every URL on the site</td></tr>
<tr><td>Images</td><td>Information the paragraph does not carry</td><td>A stock photo with keywords in the alt text</td></tr>
</tbody>
</table></div>
<h2>How should the title and the H1 relate?</h2>
<p>The title element is the usual blue link. The H1 is the heading on the page. They should make the same promise. They do not have to be identical. Google may rewrite a title that does not describe the page. The detail is in <a href="/articles/title-tags.html">how to write title tags</a>. Put the specific subject in ordinary words. A year in the title goes stale the month you forget to change it.</p>
<h2>What belongs under the headings?</h2>
<p>Open each section with the answer, then the limit or the step. A reader from search should not survive an anecdote before the definition. If you cannot list the H2s before the draft, you do not know the page yet.</p>
<p>Link with words that describe the destination. <a href="/articles/internal-linking.html">Internal linking</a> is that choice, not a quota of links per hundred words. For pictures, follow <a href="/articles/image-seo.html">image SEO</a>: a true alt, a file that fits the column, and no text that exists only inside the image.</p>
<h2>What is the pass before you publish?</h2>
<ol>
<li>One intent, written in a sentence.</li>
<li>A title and H1 that state it.</li>
<li>The answer in the first paragraph.</li>
<li>Sections for the objections and the steps.</li>
<li>Links to the next guide, not to a synonym of this one.</li>
<li>A read on a phone, where a banner often hides the answer.</li>
</ol>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Is on-page SEO just keywords in the copy?</summary><p>No. Repeating a phrase does not make the page the right result. The page has to be the thing the query asked for, and the title has to say so without a list of variants.</p></details>
<details><summary>How many words does a page need?</summary><p>Enough to answer the question and its real follow-ups. A definition can be short. A tutorial that skips a step is short in the wrong way. Matching a competitor’s word count is not a requirement.</p></details>
<details><summary>Should I optimize the meta description in the same pass?</summary><p>Write one you would be glad to see as the snippet. Google often writes its own. Do not treat the description as a ranking lever, and do not paste the title into it.</p></details>
</div>`
  },
  {
    slug: "what-is-off-page-seo",
    title: "What Is Off-Page SEO?",
    description: "Off-page SEO is the reputation and references your site earns elsewhere. It is not a license to buy links.",
    section: "seo",
    hub: "/seo/off-page-seo/",
    tags: ["off-page-seo", "link-building", "seo"],
    published: "2024-02-26",
    updated: "2026-12-14",
    index: true,
    excerpt: "References from other sites can support a page. Schemes that exist only to pass rankings are a spam risk.",
    summary: "Off-page SEO is reputation you do not fully control: links, mentions, and whether the citing page makes sense. This guide separates a useful reference from a scheme.",
    figure: "Other sites point to a page because it is useful to their readers.",
    sources: [spam, starter, helpful],
    related: ["on-page-seo", "internal-linking", "10-seo-best-practices"],
    body: `
<p>Off-page SEO is the reputation your site earns on other sites. A link is the clearest case. A mention without a link, a citation in a report, and a profile that sends the right person can matter too. You can invite that attention. You cannot control it the way you control a title on your own URL.</p>
<p class="note"><strong>About this guide.</strong> An earlier article, “What is Off-page SEO?”, was published on this site on 26 February 2024. Its full text was not recoverable. This version keeps the beginner meaning and adds the decision the short page left out: which references are worth having, and which patterns Google’s spam policies describe.</p>
<h2>What does a useful reference look like?</h2>
<p>The other page’s reader might need yours. The source is on a related subject. The link is part of a sentence, not a paid keyword block in a footer. You could explain it to that editor without embarrassment. Examples that pass that test: a tutorial citing a checklist you actually maintain, a directory listing a real business with a consistent name and address, a journalist linking to a page that documented a method.</p>
<p>A page that is only a definition copied from other blogs is a weak thing to ask anyone to cite. Make it specific first. <a href="/articles/on-page-seo.html">On-page SEO</a> is that work. <a href="/articles/internal-linking.html">Internal links</a> then make the citeable URL reachable from the rest of your site, so it is not an orphan waiting for a stranger.</p>
<h2>Which references are worth chasing?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Reference</th><th>Worth it when</th><th>Skip it when</th></tr></thead>
<tbody>
<tr><td>A link from a relevant article</td><td>Their reader has a reason to open your page</td><td>The page exists to host links</td></tr>
<tr><td>A mention of your name</td><td>The context is accurate</td><td>You would have to invent the quote</td></tr>
<tr><td>A local listing</td><td>You serve that place and the details match</td><td>The listing is for a city you do not serve</td></tr>
<tr><td>A link you paid to “pass SEO value”</td><td>Never, as a tactic</td><td>Always. That is the scheme case below</td></tr>
</tbody>
</table></div>
<h2>What creates risk instead of reputation?</h2>
<p>Google’s spam policies describe link schemes: buying or selling links that pass ranking credit, excessive exchanges, automated links, and private networks built to manipulate rankings. This site does not teach those methods. “More links” is not a strategy. A few references you can explain will teach you more than a spreadsheet of domains you do not recognize.</p>
<div class="note"><strong>Before you write to anyone.</strong> Show who wrote the page and when it was updated. Then tell the relevant person it exists, once, the way you would tell a colleague. A template that hides the pitch is still a pitch.</div>
<h2>Where does off-page work sit in the order?</h2>
<p>It does not repair a URL that cannot be crawled, and it does not turn a thin page into a source. Do the page, then the links inside your own site, then the public life of that page. The <a href="/seo/off-page-seo/">off-page hub</a> is the cluster around that sequence. The <a href="/seo/link-building/">link building</a> hub stays on the same side of the spam policies.</p>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Do I need backlinks to rank?</summary><p>Some queries are competitive enough that unknown pages struggle. That is not the same as a quota. A useful page with no scheme behind it is the starting point. Buying links to skip that step is the risk this guide refuses.</p></details>
<details><summary>Does a link without special attributes still help?</summary><p>Treat any link you asked for as a reference a reader can follow. Do not build a plan around attributes that try to pass or block ranking credit. If the link only makes sense as a ranking transfer, it is the wrong link.</p></details>
<details><summary>Should a new site do outreach in month one?</summary><p>Only after there is a page worth opening. A homepage and a thin post are not that page. Publish the specific guide first.</p></details>
</div>`
  },
  {
    slug: "10-seo-best-practices",
    title: "10 SEO Best Practices",
    description: "Ten durable SEO practices: intent, titles, internal links, index hygiene, speed, and honest measurement.",
    section: "seo",
    hub: "/seo/fundamentals/",
    tags: ["fundamentals", "audits", "seo"],
    published: "2026-12-12",
    updated: "2026-12-14",
    index: true,
    excerpt: "Ten habits that still apply after a tactic falls out of fashion, each with a place to go deeper.",
    summary: "These ten practices are the ones worth keeping when a checklist gets noisy. Each one points at the guide that does the actual work.",
    figure: "Ten habits, from intent to measurement.",
    sources: [starter, helpful, searchConsole, spam],
    related: ["on-page-seo", "technical-seo-checklist", "google-search-console", "title-tags"],
    body: `
<p>These ten practices are the durable ones: one job per URL, a title a person can trust, pages a crawler can fetch, and a report that shows queries rather than a score. They are not a promise of rankings. The short version of this article used to be a single paragraph. This is the list with a decision on each line.</p>
<h2>Which ten are worth keeping?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Practice</th><th>Do</th><th>Skip</th></tr></thead>
<tbody>
<tr><td>One intent per URL</td><td>A definition, a tutorial, or a sales page — separately</td><td>One vague URL that tries to be all three</td></tr>
<tr><td>Titles for humans</td><td>Say what the page is</td><td>Five synonyms in the title</td></tr>
<tr><td>A real heading map</td><td>One H1, then H2s for sections</td><td>Headings used as a keyword slot</td></tr>
<tr><td>Crawlable URLs</td><td>HTTPS, a true status code, a canonical you mean</td><td>A redesign that ships <code>Disallow: /</code></td></tr>
<tr><td>Internal links</td><td>The next explanation, in the sentence</td><td>Orphan pages</td></tr>
<tr><td>References you can explain</td><td>A page someone would cite</td><td>Paid links and link networks</td></tr>
<tr><td>A tolerable phone page</td><td>Type you can read, images that are not a wall</td><td>A banner that hides the answer</td></tr>
<tr><td>Updates that change a fact</td><td>Edit the claim, then the date</td><td>A new date on the same paragraph</td></tr>
<tr><td>Honest structured data</td><td>Markup that matches the visible page</td><td>A blog post marked up as a product</td></tr>
<tr><td>Queries and pages</td><td>Search Console, plus a note when you changed something</td><td>A dashboard with no decision</td></tr>
</tbody>
</table></div>
<h2>Where do you go after the list?</h2>
<p><a href="/articles/on-page-seo.html">On-page SEO</a> is practices 1, 2, and 3 in full. <a href="/articles/title-tags.html">Title tags</a> is the title line on its own, including the fact that Google rewrites titles that do not describe the page. <a href="/articles/technical-seo-checklist.html">The technical checklist</a> is practice 4, and it links on to robots.txt, sitemaps, canonicals, and redirects so this page does not pretend to be all of them.</p>
<p><a href="/articles/internal-linking.html">Internal linking</a> is practice 5. Practice 6 stops at Google’s spam policies: publish something citeable, and do not manufacture links. Practice 8 is <a href="/articles/update-old-content.html">when to update an old page</a>. Practice 10 is <a href="/articles/google-search-console.html">Search Console</a> for queries and coverage, and an analytics tool for what people did after the click. Annotate the week you published or redirected something, so you do not invent a cause later.</p>
<div class="tip"><strong>If a practice needs a tool you do not understand yet,</strong> do the version with a spreadsheet and Search Console first. A crawler can wait until you cannot click every URL yourself.</div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Are these ranking factors?</summary><p>They are conditions and habits. Google does not publish a numbered list you can complete for a position. A page that ignores them is harder to crawl or harder to trust. That is the claim.</p></details>
<details><summary>Should I do all ten before I publish?</summary><p>Do 1, 2, 4, and 5 on the URL you are about to ship. Add the rest as the site grows. Waiting for structured data and a phone audit on a first article is how the first article never ships.</p></details>
<details><summary>What if a blog tells me the opposite?</summary><p>Check the date and the source. If the advice only works as a trick, and it conflicts with Search Central, keep the practice on this page.</p></details>
</div>`
  },
  {
    slug: "technical-seo-checklist",
    title: "Technical SEO Checklist",
    description: "A practical technical SEO checklist: hosts, status codes, sitemaps, canonicals, templates, and index coverage.",
    section: "seo",
    hub: "/seo/technical-seo/",
    tags: ["technical-seo", "audits", "seo"],
    published: "2026-12-12",
    updated: "2026-12-14",
    index: true,
    featured: 6,
    excerpt: "Fix access and indexation before you rewrite another title.",
    summary: "Technical SEO is the set of conditions that let a crawler reach the right URL. This checklist is the order, and it points at the guide for each decision.",
    figure: "The canonical URL should be the one you meant to publish.",
    sources: [starter, searchConsole, { title: "Robots.txt introduction — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro" }, { title: "Sitemaps overview — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" }],
    related: ["robots-txt", "xml-sitemaps", "canonicals-and-duplicates", "redirects"],
    body: `
<p>A new headline cannot help a URL that redirects in a circle or ships with noindex left on from staging. Technical SEO is the pass that checks access before you edit copy. Do it in the order below. The printable list is the <a href="/resources/technical-seo-checklist/">technical SEO checklist</a>. This page is the order and the reason. The linked guides are the detail.</p>
<h2>What do you check first?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Check</th><th>Pass looks like</th><th>Open this if it fails</th></tr></thead>
<tbody>
<tr><td>Host and HTTPS</td><td>One hostname, HTTP and the other host 301 to it, a valid certificate, homepage 200</td><td><a href="/articles/redirects.html">Redirects</a></td></tr>
<tr><td>robots.txt</td><td>Public pages are fetchable. A disallow has a reason you can say</td><td><a href="/articles/robots-txt.html">robots.txt</a></td></tr>
<tr><td>Sitemap</td><td>Canonical, indexable 200s only</td><td><a href="/articles/xml-sitemaps.html">XML sitemaps</a></td></tr>
<tr><td>Duplicates</td><td>Each indexable page canonicals to itself, unless it is a true copy</td><td><a href="/articles/canonicals-and-duplicates.html">Canonicals</a></td></tr>
<tr><td>Retired URLs</td><td>One hop to the page that still answers, or a real 404</td><td><a href="/articles/redirects.html">Redirects</a></td></tr>
<tr><td>What Google stored</td><td>You can explain an exclusion before you add a plugin</td><td><a href="/articles/google-search-console.html">Search Console</a></td></tr>
</tbody>
</table></div>
<h2>What should the template already have?</h2>
<p>Indexable templates need a title, a meta description you would accept as a snippet, and one H1. Pagination should be a choice, not an accident of the theme. Images in the template need dimensions so the layout does not jump. Structured data should describe the visible page, not a type you wish you qualified for.</p>
<div class="note"><strong>Missing pages.</strong> Return 404 or 410. Serving the homepage for every unknown URL makes dead addresses look like copies of the front page.</div>
<h2>How far do you go on speed?</h2>
<p>Start with the largest image, the extra font weights, and the scripts you do not need. Core Web Vitals are worth knowing on the template people actually use. They are not a substitute for a page that answers the query, and a perfect lab score is not the goal of this checklist.</p>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Do I need a crawler for this list?</summary><p>On a small site, click the important URLs and read the page source for noindex, the canonical, and the title. Add a crawler when you can no longer do that by hand. The crawler does not decide which rows matter.</p></details>
<details><summary>What if Search Console disagrees with the checklist?</summary><p>Believe the URL inspection for that URL. The checklist is the order of work. The report is what happened. Read the reason before you change five settings at once.</p></details>
<details><summary>Should every item be perfect before I write?</summary><p>Blockers first: a sitewide disallow, a wrong canonical, a redirect loop. A missing meta description is not a blocker. Write the page.</p></details>
</div>`
  },
  {
    slug: "keyword-research",
    title: "A Practical Keyword Research Guide",
    description: "Keyword research groups the language people use into pages. Volume numbers are clues, not orders.",
    section: "seo",
    hub: "/seo/keyword-research/",
    tags: ["keyword-research", "seo"],
    published: "2026-12-12",
    updated: "2026-12-14",
    index: true,
    excerpt: "Collect the words readers use, group them by intent, and assign one primary page.",
    summary: "Keyword research turns the language people use into a map of URLs. Volume is a clue. The decision is which questions share a page.",
    figure: "Group similar questions onto one page.",
    sources: [starter, searchConsole, { title: "Keyword research template", url: "/resources/keyword-research-template/" }],
    related: ["google-search-console", "on-page-seo", "title-tags", "update-old-content"],
    body: `
<p>A keyword is evidence of words people use, not a prize. Research turns that evidence into a map: this URL owns this question, that URL owns the comparison, and these three phrases are the same intent so they share a page. You can start without a paid tool. You should not start by sorting a spreadsheet on the biggest number.</p>
<h2>Which intent gets the URL?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Intent</th><th>The person is trying to</th><th>A fitting page</th><th>A bad split</th></tr></thead>
<tbody>
<tr><td>Know</td><td>Understand a term or a process</td><td>Explainer or tutorial</td><td>A second URL that defines the same term with a synonym</td></tr>
<tr><td>Compare</td><td>Choose between approaches</td><td>A comparison with criteria you will stand behind</td><td>A list of brand names and star ratings you did not test</td></tr>
<tr><td>Do</td><td>Complete a task or buy</td><td>Steps, or a product page you sell</td><td>A fake checkout for a product you do not offer</td></tr>
<tr><td>Visit</td><td>Find a place or a brand</td><td>A local or brand page that is true</td><td>A city page for a city you do not serve</td></tr>
</tbody>
</table></div>
<p>A high number beside a query does not mean you should write the page. If you cannot add a decision, a limit, or an example a careful reader cannot already get, leave it.</p>
<h2>Where do the phrases come from?</h2>
<ul>
<li>Questions readers already send you.</li>
<li>Queries in <a href="/articles/google-search-console.html">Search Console</a> on pages you already have. Those are words real visits used.</li>
<li>Autocomplete and the related questions on a results page. Use them as language, then open the results and see what format already answers them.</li>
<li>Your own site search, if you have it.</li>
</ul>
<p>Paid tools estimate volume and show other sites’ pages. Vendors disagree. Record which tool a number came from so you do not treat it as a census. Keyword Planner is built for ads. Treat its ranges as a clue.</p>
<h2>How do you group before you name the URL?</h2>
<p>Put the phrases in the <a href="/resources/keyword-research-template/">keyword research template</a>. Cluster rows that one page would answer. A worked grouping, without invented volumes: “what is a title tag,” “title tag vs H1,” and “why did Google change my title” can live on one page, because one reader is trying to write the blue link. “How to redirect an old URL” is a different job and a different page. “XML sitemap template” is a third. If you already have the title page, add the missing section. Do not publish a near-duplicate. That choice is <a href="/articles/update-old-content.html">updating the old page</a>.</p>
<ol>
<li>Cluster by the job, not by a shared word.</li>
<li>Pick a primary phrase that can be the <a href="/articles/title-tags.html">title</a>. Keep the others as sections.</li>
<li>If a page exists, improve it.</li>
<li>Link the cluster. A spreadsheet without <a href="/articles/internal-linking.html">internal links</a> is not a site.</li>
</ol>
<p><a href="/articles/on-page-seo.html">On-page SEO</a> starts after this map exists. Research that never becomes a title and a first paragraph is a hobby.</p>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>How many keywords should one page target?</summary><p>One job. Several phrases can share that job. If answering the second phrase requires a different format, it is a second page.</p></details>
<details><summary>Should I trust a difficulty score?</summary><p>Use it only as a vendor’s model. It is not a measurement of your chances. Your own queries in Search Console are closer to evidence than a score on a topic you have never published.</p></details>
<details><summary>What if the volume is zero?</summary><p>A question your customers ask can still deserve a page. Volume estimates miss new wording and small niches. Zero is a reason to look twice, not an automatic no.</p></details>
</div>`
  },
  {
    slug: "seo-vs-aeo-geo",
    title: "SEO vs AEO vs GEO",
    description: "SEO, AEO, and GEO describe overlapping work. Google says generative search optimization is still SEO. Citations are not guaranteed.",
    section: "ai-search",
    hub: "/ai-search/geo/",
    tags: ["aeo", "geo", "optimization", "ai", "ai-search"],
    published: "2025-12-03",
    updated: "2026-12-14",
    index: true,
    featured: 2,
    excerpt: "How the three labels differ, where they overlap, and what Google’s documentation says.",
    summary: "SEO is the discipline. AEO and GEO are names for writing pages so answer systems can use them. They are not a promise of placement.",
    figure: "Three labels, one requirement: a page worth retrieving.",
    sources: [aiGuide, attribution, geoPaper, starter],
    related: ["what-is-seo", "what-is-aeo", "what-is-geo", "optimize-for-ai-search"],
    body: `
<p>SEO, AEO, and GEO are three names for overlapping work. SEO is the discipline: a page that can be crawled, stored, and matched to a query. AEO is a writing habit: the answer is stated where a person can repeat it. GEO is a research and industry label for being included, accurately, when a generative system writes an answer from sources. None of them is a guarantee of a ranking or a citation.</p>
<p class="note"><strong>About this guide.</strong> An earlier article compared the three terms on 3 December 2025. That URL now redirects here. The short version said to use them together. This update keeps that idea and follows Google’s later documentation, which treats the Search work as SEO.</p>
<h2>How do the three labels differ?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Term</th><th>What people usually mean</th><th>What it is not</th><th>On this site</th></tr></thead>
<tbody>
<tr><td>SEO</td><td>Crawlable, indexable pages that match a query</td><td>A guaranteed rank</td><td><a href="/articles/what-is-seo.html">What SEO is</a></td></tr>
<tr><td>AEO</td><td>A direct, accurate answer a snippet or an answer product could use</td><td>A Google product name, or a setting in Search Console</td><td><a href="/articles/what-is-aeo.html">What AEO is</a></td></tr>
<tr><td>GEO</td><td>A 2023 research term, later a marketing label, for visibility in generated answers</td><td>A separate Google ranking system</td><td><a href="/articles/what-is-geo.html">What GEO is</a></td></tr>
</tbody>
</table></div>
<h2>What does Google say?</h2>
<p>Google’s guide to generative AI features on Search says those features are rooted in core ranking and quality systems. Pages are retrieved from the index, and links in the response are supposed to support the statements. In that guide, Google says AEO and GEO are terms you may see, and that from Search’s point of view optimizing for generative AI search is still SEO.</p>
<p>The labels stay useful because readers search for them. They are not a bypass around indexation or helpfulness. A service that sells GEO as if it were a second ranking product is selling a setting the documentation does not offer.</p>
<h2>Where does the paper fit?</h2>
<p>A 2023 paper, “GEO: Generative Engine Optimization,” used the term for visibility in generative engines and proposed a benchmark. It is a source for the phrase. It is not Google’s documentation, and this site does not turn its methods into a checklist without a current primary source.</p>
<h2>How do you use them together?</h2>
<ol>
<li>Do the SEO: one URL, internal links, indexation, a specific purpose.</li>
<li>Do the AEO writing: define the term in the opening, use a question heading when it helps, and keep the answer accurate.</li>
<li>Do the part of GEO you control: name the thing clearly, cite sources, show the author, and correct facts. The practical pass is <a href="/articles/optimize-for-ai-search.html">how to optimize for AI search</a>.</li>
</ol>
<div class="note"><strong>A test.</strong> If the advice still helps a person who never sees an AI answer, because the page is clearer and better sourced, keep it. If it only makes sense as a trick for a model, drop it. No format guarantees an AI Overview, a ChatGPT citation, or a featured snippet.</div>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Should I pick one and ignore the others?</summary><p>Do SEO first. AEO is how you write the page. GEO is the name for the same page being usable as a source. Skipping SEO and buying a GEO package leaves you with a label and a URL that may not be indexed.</p></details>
<details><summary>Is AEO the same as featured snippets?</summary><p>Snippets are one place a direct answer can be used. AEO is the writing habit, not that box. You can write the answer and never be quoted.</p></details>
<details><summary>Did Google replace SEO with GEO?</summary><p>No. The published guide says the work of optimizing for those Search features is still SEO.</p></details>
</div>`
  },
  {
    slug: "what-is-aeo",
    title: "What Is AEO?",
    description: "AEO means answer engine optimization: writing a direct, sourced answer. It does not force an AI citation.",
    section: "ai-search",
    hub: "/ai-search/aeo/",
    tags: ["aeo", "ai", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-14",
    index: true,
    excerpt: "Answer engine optimization is a writing practice. Google still frames the visibility problem as SEO.",
    summary: "AEO is the habit of answering a question clearly enough that a person, a snippet, or an answer product can use the page. A citation is not owed to you.",
    figure: "Put the definition where a reader can find it immediately.",
    sources: [aiGuide, helpful, starter],
    related: ["seo-vs-aeo-geo", "what-is-geo", "on-page-seo", "optimize-for-ai-search"],
    body: `
<p>Answer engine optimization, or AEO, means writing a page so the question has a direct, accurate answer near the top, with the limit and the detail underneath. People use the phrase for featured snippets, voice-style results, and chat or overview products that quote the web. There is no AEO setting in Search Console. Google’s generative-AI guide says this work, from Search’s point of view, is still SEO.</p>
<h2>What does the writing look like?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Do</th><th>Why</th><th>Do not</th></tr></thead>
<tbody>
<tr><td>Put the question in the title or an H2</td><td>The reader, and a summarizer, can see the job</td><td>Hide the question in a story</td></tr>
<tr><td>Answer in the next sentences</td><td>Someone can repeat the claim correctly</td><td>Spend the opening on why the topic matters</td></tr>
<tr><td>Add the condition</td><td>The answer has a boundary</td><td>State a rule with no “when this does not apply”</td></tr>
<tr><td>Cite a fact that can go stale</td><td>The date and the source sit near the claim</td><td>Leave a platform claim unsourced</td></tr>
</tbody>
</table></div>
<p>This page opens with a definition of AEO, then says what AEO is not. That order is the habit. <a href="/articles/on-page-seo.html">On-page SEO</a> is the same habit applied to one URL: intent, title, headings, and links. <a href="/articles/seo-vs-aeo-geo.html">SEO vs AEO vs GEO</a> is how the labels sit next to each other.</p>
<h2>What does AEO not do?</h2>
<p>It does not let you stuff a page with questions you do not answer. It does not justify hidden text. It does not replace access to the URL. A clear answer on a noindex page is invisible to Google Search. It also does not force a citation. You can do the writing and never be quoted. The next pass, if the page is already clear, is <a href="/articles/optimize-for-ai-search.html">making it a safe source</a>, which is still not a request form.</p>
<h2>What is the editing pass?</h2>
<ol>
<li>Find the sentence that is the answer. If you cannot, write it and move it up.</li>
<li>Delete the introduction that only delays that sentence.</li>
<li>Add who the answer is for, and when it does not apply.</li>
<li>Link the deeper guide instead of repeating it badly.</li>
</ol>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Is AEO different from SEO?</summary><p>As a job inside a company, people split them. As a system, Google’s guide treats optimization for its generative Search features as SEO. Use AEO as the name of the writing. Do not use it as a second ranking product.</p></details>
<details><summary>Should every heading be a question?</summary><p>Only when the section answers that question. A heading that asks something the paragraph never answers is worse than a plain label.</p></details>
<details><summary>Will a FAQ block get me cited?</summary><p>A FAQ helps when the questions are real. It is not a citation machine. Unanswered questions and hidden text are the failure mode.</p></details>
</div>`
  },
  {
    slug: "what-is-geo",
    title: "What Is GEO?",
    description: "GEO means generative engine optimization, a term from a 2023 research paper and later marketing use. Google still calls the Search work SEO.",
    section: "ai-search",
    hub: "/ai-search/geo/",
    tags: ["geo", "ai", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-14",
    index: true,
    excerpt: "The term is real. A guaranteed citation in an AI answer is not.",
    summary: "GEO is a label for being included, accurately, when a generative system answers with the help of web sources. On Google Search, that still depends on ordinary retrieval.",
    figure: "GEO is a label for visibility in generated answers, not a magic tag.",
    sources: [geoPaper, aiGuide, attribution, spam],
    related: ["seo-vs-aeo-geo", "what-is-aeo", "optimize-for-ai-search", "what-is-seo"],
    body: `
<p>GEO means generative engine optimization. In a 2023 paper by Aggarwal and co-authors, the phrase names visibility when a generative system writes an answer from sources. Marketers later stretched it to cover almost any AI-search tactic. On Google Search, the published guide says those features are grounded in core ranking systems, and that optimizing for them is still SEO. A citation is not a setting you can buy.</p>
<h2>What is easy to oversell?</h2>
<p>A generated answer may cite a page, mention a brand, or do neither. The product decides. A package that promises a quota of citations is selling a control the systems do not publish. Read a pitch with three questions: which product it affects, which public document supports the method, and what happens if the page is not indexed. A list of secret triggers is a reason to walk away.</p>
<div class="table-wrap"><table>
<thead><tr><th>Claim</th><th>Keep it if</th><th>Drop it if</th></tr></thead>
<tbody>
<tr><td>“We will get you cited”</td><td>They show a method you can check, and they do not promise a count</td><td>The offer is a quota</td></tr>
<tr><td>“GEO replaces SEO”</td><td>Never, on Google’s own wording</td><td>The page still has to be indexed</td></tr>
<tr><td>“Add this file and models will obey”</td><td>You have a real policy for your own site</td><td>It is sold as a ranking tactic</td></tr>
<tr><td>“Mark the page up and an answer engine must quote it”</td><td>The markup matches visible content</td><td>The type is a costume for a citation</td></tr>
</tbody>
</table></div>
<h2>What work still belongs under the label?</h2>
<ul>
<li>Pages that are allowed to be indexed. <a href="/articles/what-is-seo.html">SEO</a> is that gate.</li>
<li>A specific claim, not a remix of the current top results. <a href="/articles/what-is-aeo.html">AEO</a> is how the claim is written.</li>
<li>A named author, a date, and a source a reader can open.</li>
<li>The product, concept, place, or person named in plain language, the same way each time.</li>
<li>A correction when a fact changes, so an old citation does not preserve the error. That habit is <a href="/articles/update-old-content.html">updating the page</a>.</li>
</ul>
<p>The practical order is <a href="/articles/optimize-for-ai-search.html">optimize for AI search</a>. The comparison of the three names is <a href="/articles/seo-vs-aeo-geo.html">SEO vs AEO vs GEO</a>.</p>
<h2>What will this site not teach?</h2>
<p>Cloaking, hidden prompts, and scaled pages built only to bait an answer engine. Those patterns meet the spam policies Google already publishes: manipulation, and content made primarily to game visibility.</p>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Is GEO a Google product?</summary><p>No. It is a research term and a marketing label. Google’s guide mentions the term and then says the Search work is SEO.</p></details>
<details><summary>Does the 2023 paper tell me what to do on my site?</summary><p>It explains the phrase and a benchmark. It is not a manual, and it is not Search Central. Use it to understand the word. Use Google’s docs and your own pages for the work.</p></details>
<details><summary>Can a page be “GEO optimized” and still fail?</summary><p>Yes. If it is blocked, duplicated, or only a paraphrase, a generative product that retrieves from search has little reason to use it. The label does not repair that.</p></details>
</div>`
  },
  {
    slug: "optimize-for-ai-search",
    title: "How to Optimize Content for AI Search",
    description: "Make pages retrievable, specific, sourced, and maintained. That is the practical version of AI search optimization.",
    section: "ai-search",
    hub: "/ai-search/optimization/",
    tags: ["optimization", "ai-content", "ai", "ai-search"],
    published: "2026-12-12",
    updated: "2026-12-14",
    index: true,
    featured: 3,
    excerpt: "Indexation, original detail, citations, and updates — without a promise that a model will quote you.",
    summary: "Optimizing for AI search means making a page a safe, specific source for systems that retrieve web pages and then write. It is an editorial standard, not a ranking hack.",
    figure: "A retrieved page should be accurate enough to cite.",
    sources: [aiGuide, attribution, helpful, aiContent],
    related: ["what-is-aeo", "what-is-geo", "google-search-console", "update-old-content"],
    body: `
<p>Optimizing a page for AI search means making it retrievable, specific, sourced, and maintained, so a system that answers from the web could use it without embarrassing the person who clicks. On Google, the published description is retrieval from Search, then a written answer with links. You do not get a switch that forces the quote. You do get the page.</p>
<h2>What can you actually change?</h2>
<div class="table-wrap"><table>
<thead><tr><th>Requirement</th><th>A pass</th><th>A fail</th></tr></thead>
<tbody>
<tr><td>Reachable</td><td>200, the canonical host, not blocked, not an accidental noindex</td><td>A staging disallow, or a URL only you know</td></tr>
<tr><td>Specific</td><td>One question, the answer, then the limit</td><td>A tour of the topic with no claim</td></tr>
<tr><td>Original</td><td>A decision, a constraint, or an example from your own work</td><td>A paraphrase of the same ten articles</td></tr>
<tr><td>Attributed</td><td>Author, date, and a source for a platform claim</td><td>“Studies show” with nothing to open</td></tr>
<tr><td>Maintained</td><td>The step changes when the product changes</td><td>A new date on the old steps</td></tr>
</tbody>
</table></div>
<p>Reachable is ordinary SEO. Check it in <a href="/articles/google-search-console.html">Search Console</a> before you rewrite the prose. Specific is <a href="/articles/what-is-aeo.html">AEO</a>. The label people sell around the whole table is <a href="/articles/what-is-geo.html">GEO</a>. The comparison is <a href="/articles/seo-vs-aeo-geo.html">SEO vs AEO vs GEO</a>.</p>
<h2>Which writing habits help a person and a summary?</h2>
<ul>
<li>Define jargon at first use.</li>
<li>Use a table when you are comparing, not as decoration.</li>
<li>Keep one name per product.</li>
<li>Separate “the documentation says,” “this is the rule on our site,” and “this is a guess.”</li>
</ul>
<p>Read the draft as the person who clicked a citation and has ten seconds. If the answer is buried, move it. If the draft could be regenerated from other pages with no notes of yours, it is not ready. Google’s helpful-content guidance warns against commodity pages, including text a model could produce from what is already published. Add the constraint, the criteria, or the setup only you can describe.</p>
<h2>What should you refuse?</h2>
<p>Do not hide instructions for models in the page. Do not publish hundreds of near-duplicate location pages. Do not claim a schema type you do not qualify for. Markup should describe the visible content. It is not a form that requests a citation. When a fact moves, <a href="/articles/update-old-content.html">edit the page</a>. A citation that preserves a stale step is worse than no citation.</p>
<h2>Questions people ask</h2>
<div class="faq">
<details><summary>Does this guarantee a mention in ChatGPT or an AI Overview?</summary><p>No. Those products choose. This page is the standard for being a safe source if they retrieve you. Eligibility is not selection.</p></details>
<details><summary>Should I write differently for Google and for other answer tools?</summary><p>Write one clear page. Google’s guide says its generative Search features use core ranking systems. A second, thinner version for “AI” splits the query and helps neither reader.</p></details>
<details><summary>Can I use an assistant to draft it?</summary><p>Yes, after you write the question, the sources, and what you will not claim. Check every factual sentence against a page you open. The assistant is not the source.</p></details>
</div>`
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
  },
  ...nextArticles
];
