export const seoClusters = {
  "seo/fundamentals": {
    h1: "What Are SEO Fundamentals?",
    metaTitle: "SEO Fundamentals",
    metaDescription: "SEO fundamentals are crawlable URLs, one clear query per page, and links that explain the site. Learn the order to practice them before you buy a tool.",
    answer: "SEO fundamentals are the parts that stay useful after a tactic expires: a URL a search engine can fetch, a page that answers one query, and links that show which page is the parent. Keyword scores and plugins are optional. These three are not.",
    sections: [
      {
        heading: "What should you learn before a tool?",
        paragraphs: [
          "Learn the sequence a search engine actually runs. It discovers a URL, decides whether to store it, then chooses among stored pages when someone searches. If you cannot say which of those three steps failed, a rank tracker will only give you a number.",
          "The [[/articles/what-is-seo.html|beginner SEO guide]] walks through that sequence. This page is the filter in front of it: if a lesson does not change crawl access, the query a page answers, or the links between pages, it is not a fundamental."
        ]
      },
      {
        heading: "What should you skip in the first month?",
        paragraphs: [
          "Skip anything that needs a score you cannot see in your own data. Domain rating, a plugin’s “SEO score,” and a promise of page one are not fundamentals. They are products. Google’s starter guide does not ask you to buy them.",
          "Also skip publishing ten pages that answer the same question. A new site gets further with Search Console, five distinct URLs, and internal links than with a glossary of synonyms. [[/articles/10-seo-best-practices.html|10 SEO best practices]] is the short list I would actually keep."
        ],
        bullets: [
          "Connect Search Console before you rewrite titles.",
          "Give each URL one job: a definition, a comparison, or a procedure.",
          "Link the new page from the [[/seo/|SEO pillar]] or from a page that already gets visits.",
          "Read the query report before you invent a ranking story."
        ]
      },
      {
        heading: "How do you practice on a site you control?",
        paragraphs: [
          "Pick one URL and write down three lines: can Google fetch it, what question it answers, and which page links to it. Fix the first line that is weak. Then move to the next URL. That loop is the whole beginner curriculum.",
          "When the loop is boring, you are ready for a narrower page: [[/seo/technical-seo/|technical SEO]] if the fetch fails, [[/seo/on-page-seo/|on-page SEO]] if the question is muddy, [[/seo/keyword-research/|keyword research]] if you are guessing the language people use."
        ]
      }
    ],
    table: {
      heading: "A fundamental versus a distraction",
      headers: ["Keep", "Why it lasts", "Park it"],
      rows: [
        ["Index coverage", "A hidden page cannot rank", "A toolbar score"],
        ["One query per URL", "Mixed intent helps none of the searches", "A density percentage"],
        ["Internal links", "They are the map you control", "A bought link package"],
        ["Search Console queries", "They are your own evidence", "A competitor’s traffic estimate"]
      ]
    },
    faqs: [
      { q: "Are SEO fundamentals different for a small business?", a: "The sequence is the same. A local business adds a true name, address, and service area, which [[/seo/local-seo/|local SEO]] covers. It does not get a shorter version of crawl and index." },
      { q: "Do I need to understand algorithms?", a: "You need the published model: crawl, index, and systems that reward helpful pages. You do not need a leaked factor list. Those lists go stale and were never a contract." },
      { q: "Where do AI answers fit?", a: "After the page can be retrieved. The [[/ai-search/|AEO and GEO pillar]] explains why a clever summary on a blocked URL changes nothing." }
    ],
    sources: [
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  },
  "seo/technical-seo": {
    h1: "What Is Technical SEO?",
    metaTitle: "Technical SEO",
    metaDescription: "Technical SEO is whether a URL can be fetched, indexed, and understood. Fix blockers before you rewrite headlines, using a pass or fail list rather than a score.",
    answer: "Technical SEO is the work that decides whether a search engine can fetch a URL and keep it. Status codes, robots rules, canonicals, sitemaps, and accidental noindex tags belong here. A headline does not, until those checks pass.",
    sections: [
      {
        heading: "Which failures make the writing irrelevant?",
        paragraphs: [
          "A 404, a redirect loop, a robots.txt disallow, and a noindex left on from staging all end the job early. The page can be beautiful and still be invisible. I treat those as blockers, not as style suggestions.",
          "The [[/articles/technical-seo-checklist.html|technical SEO checklist]] and the printable [[/resources/technical-seo-checklist/|checklist page]] are the same idea: pass or fail, in an order. A lab score of 92 does not override a noindex."
        ]
      },
      {
        heading: "What is worth doing after the blockers?",
        paragraphs: [
          "One canonical host with HTTPS. A sitemap that lists real pages, not every filter URL. Internal links that use the canonical address. A mobile layout that shows the same primary text as desktop. Structured data only when the page is actually that type of thing.",
          "I do not start with a sitewide schema injection. Wrong structured data is a trust problem, and Google’s documentation is clear that markup does not buy a ranking. Use it when it describes the page honestly."
        ],
        bullets: [
          "Check index coverage in Search Console before you audit wording.",
          "Remove staging noindex and a leftover coming-soon plugin.",
          "Keep one sitemap of URLs you want stored.",
          "Test redirects once. Chains waste crawl and confuse canonicals."
        ]
      },
      {
        heading: "How is this different from a speed obsession?",
        paragraphs: [
          "Speed matters because a slow, unstable page is harder to use. It is not the first technical question. A blocked URL with a perfect speed score is still blocked. Fix access, then heavy images and a theme that loads a dozen unused scripts.",
          "[[/web/performance/|Website speed]] is the place for that second pass. [[/seo/audits/|SEO audits]] is how you repeat the whole review without turning it into a 90-page PDF."
        ]
      }
    ],
    table: {
      heading: "Fix these before you touch a title",
      headers: ["Check", "Pass looks like", "Fail looks like"],
      rows: [
        ["Status", "200 on the canonical URL", "404, 500, or a loop"],
        ["Robots", "The URL is allowed", "Disallow on a page you need"],
        ["Index directive", "No accidental noindex", "Staging tag left in the head"],
        ["Canonical", "One preferred host and path", "HTTP and HTTPS both live"],
        ["Sitemap", "Only URLs you want indexed", "Every parameter URL included"]
      ]
    },
    faqs: [
      { q: "Is technical SEO a one-time setup?", a: "The first pass is a setup. Templates, plugins, and migrations break it again. Recheck coverage after any launch, not after every blog post." },
      { q: "Does a sitemap force indexing?", a: "No. A sitemap is a hint. Google can ignore a URL that is thin, duplicate, or blocked. The sitemap’s job is to list the URLs you actually want considered." },
      { q: "Should every page have structured data?", a: "No. Mark up a page when the type is true: an article, a breadcrumb, an organization. Do not invent a product or a review to chase a rich result." }
    ],
    sources: [
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Robots meta tag and X-Robots-Tag", url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag" }
    ]
  },
  "seo/on-page-seo": {
    h1: "What Is On-Page SEO?",
    metaTitle: "On-Page SEO",
    metaDescription: "On-page SEO is the title, the answer, the headings, and the links on one URL. Match the page to one intent instead of repeating a keyword.",
    answer: "On-page SEO is everything you change on a single URL so a person and a search engine can tell what question it answers. The title, the first paragraph, the headings, and the links do that work. Repeating a keyword until the sentence breaks does not.",
    sections: [
      {
        heading: "What does one page have to decide?",
        paragraphs: [
          "Decide the intent before the draft. A definition, a comparison, and a step-by-step fix are three pages. Folding them into one vague article usually ranks for none of them, because the reader who wanted the steps leaves, and the reader who wanted the definition never finds it.",
          "[[/articles/on-page-seo.html|What is on-page SEO]] is the shorter article. Use this page when you are about to publish and need the edit order: intent, opening answer, headings, then links."
        ]
      },
      {
        heading: "How should the opening be written?",
        paragraphs: [
          "Put the answer in the first sentences, under a heading that is the question. I do this so a hurried reader and an answer engine can both lift a clean passage. The detail comes after, with a table when the page is a comparison and a source when the claim is not obvious.",
          "The title tag should match that promise and stay specific. A title written only to contain a keyword, with the real point buried, trains people to click back. That is an on-page problem, not a mystery of the algorithm."
        ],
        bullets: [
          "One H1, and it should be the question or the task.",
          "H2s that a stranger could turn into a table of contents.",
          "Internal links that name the next page, not “click here.”",
          "Image names and alt text that describe the image, not a keyword list."
        ]
      },
      {
        heading: "What do popular on-page checklists oversell?",
        paragraphs: [
          "Many tool checklists grade you for using the keyword in the first hundred words, the slug, and every heading. That advice produces pages that sound alike. Google’s helpful-content guidance asks for people-first pages, not a density target.",
          "Use the checklist as a reminder that the title, the URL, and the headings exist. Then read the page aloud. If it only makes sense to the tool, rewrite it. [[/seo/keyword-research/|Keyword research]] tells you which query earned the URL. It does not tell you to paste the query everywhere."
        ]
      }
    ],
    table: {
      heading: "Edit order for one URL",
      headers: ["Step", "Question to answer", "Stop when"],
      rows: [
        ["Intent", "Is this a definition, a comparison, or a task?", "You can say it in one line"],
        ["Opening", "Can someone quote the answer without scrolling?", "The first paragraph stands alone"],
        ["Headings", "Do they match the questions people actually ask?", "Each H2 could be its own snippet"],
        ["Links", "Where should the reader go next?", "Every important sibling is named"]
      ]
    },
    faqs: [
      { q: "Does the meta description rank the page?", a: "Treat it as the snippet you would like shown, not as a ranking lever. Google often rewrites snippets. Write it so a person knows what they will get if it is used." },
      { q: "How long should an on-page guide be?", a: "Long enough to finish the job the query asked for. A definition that runs to 3,000 words to look complete is padding. A procedure that skips the failure cases is too short." },
      { q: "Where do internal links belong?", a: "In the sentence where the reader needs the next page. A block of links with no reason is a sitemap, and the [[/seo/|SEO pillar]] already is one." }
    ],
    sources: [
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  },
  "seo/off-page-seo": {
    h1: "What Is Off-Page SEO?",
    metaTitle: "Off-Page SEO",
    metaDescription: "Off-page SEO is the mentions and links you do not fully control. Earn references with pages worth citing, and stay away from link schemes.",
    answer: "Off-page SEO is reputation that lives on other sites: links, citations, and mentions. You can earn some of it by publishing something worth citing. You cannot honestly buy your way into trust, and Google’s spam policies describe the schemes that try.",
    sections: [
      {
        heading: "What counts as a useful mention?",
        paragraphs: [
          "A useful mention is a relevant page that points at you because the reader needs your explanation. The link is a reference, not a trophy. An unlinked mention can still associate your name with a topic, but I would not build a plan that hopes for mentions and never gives people a page to cite.",
          "[[/articles/what-is-off-page-seo.html|What is off-page SEO]] states that limit in short form. [[/seo/link-building/|Link building]] is the narrower page about earning the reference without a marketplace."
        ]
      },
      {
        heading: "What should you refuse to buy?",
        paragraphs: [
          "Refuse packages that sell “do-follow homepage links,” private networks, and guest posts that exist only to hold a keyword. Those patterns are the ones spam policies warn about. A report that hides the linking URLs is not evidence.",
          "Start on your own site. A page that nothing of yours links to is a weak thing to pitch. Fix [[/seo/on-page-seo/|on-page SEO]] and internal links first, then tell the specific person who already covers the topic that the page exists."
        ]
      },
      {
        heading: "How do you judge a link you already have?",
        paragraphs: [
          "Open the page. If a person would not follow the link, the reference is decorative. If the site exists to sell links, the reference is a risk. I keep a short note: the URL, why it mentioned us, and whether I would want that mention again.",
          "Tool metrics can sort a large list. They cannot tell you the sentence around the link. Read that sentence."
        ]
      }
    ],
    table: {
      heading: "A reference versus a scheme",
      headers: ["Situation", "Treat it as", "Next move"],
      rows: [
        ["A relevant article cites your guide", "A real mention", "Say thank you and link internally to that guide"],
        ["A directory lists every business", "A citation, sometimes useful locally", "Keep the name and address accurate"],
        ["A seller offers 50 links for a fee", "A scheme", "Do not buy it"],
        ["A guest post is only an excuse for an anchor", "A scheme with a byline", "Publish on your own site instead"]
      ]
    },
    faqs: [
      { q: "Do brand mentions replace links?", a: "Mentions help people and some AI systems associate a name with a topic. A link is still how a crawler moves from their page to yours. I want both, and I do not pretend an unlinked mention is a backlink." },
      { q: "Should I disavow links?", a: "Only when you have a real spam pattern you helped create or cannot get removed. A routine disavow of every odd link is not a monthly task. Google’s documentation treats disavow as an advanced tool." },
      { q: "Is social media off-page SEO?", a: "Social can introduce a page to people. Those shares are not the same thing as a citation on a durable article. Count them as distribution, which [[/blogging/traffic/|blog traffic]] covers." }
    ],
    sources: [
      { title: "Spam policies for Google web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
      { title: "Link schemes — Google Search Central", url: "https://developers.google.com/search/docs/essentials/spam-policies#link-spam" }
    ]
  },
  "seo/local-seo": {
    h1: "What Is Local SEO?",
    metaTitle: "Local SEO",
    metaDescription: "Local SEO helps people find a real business nearby. Use one true name and address, a service page that states the area, and reviews you actually received.",
    answer: "Local SEO is how a real place or a real service area shows up when someone nearby searches. The business name, the address, the category, and the page on your site need to describe the same business. Inventing city pages for towns you do not serve is not local SEO.",
    sections: [
      {
        heading: "What has to match?",
        paragraphs: [
          "The name on the site, the Google Business Profile, and the sign on the door should be the same business. A keyword stuffed into the business name is a known policy problem, not a clever local tactic. Categories should be the ones you would tell a customer out loud.",
          "If you visit customers instead of receiving them, say the area you actually cover on one strong service page. Do not publish fifty thin pages that swap the city name and keep the same paragraph."
        ]
      },
      {
        heading: "Which page should rank for the service?",
        paragraphs: [
          "The page that explains the service, the area, and how to ask for it. A homepage that talks about “solutions” is a weak local result. Link that service page from the menu and from the profile if the profile allows a site URL.",
          "Reviews belong on the profile and, when you have permission and they are real, can be quoted on the site. Do not write reviews yourself or buy a block of five-star text. [[/seo/off-page-seo/|Off-page SEO]] covers citations. The local version is simply: the citation must be the same business."
        ],
        bullets: [
          "One profile for one staffed location.",
          "Hours and phone number that a person answers.",
          "Photos of the real place or the real work.",
          "A service page that names the area without a city-name template."
        ]
      },
      {
        heading: "How do you tell a local problem from a general SEO problem?",
        paragraphs: [
          "If the business does not appear for its own name, fix the profile and the name on the site first. If it appears for the name but not for the service, the service page is the gap. If neither the name nor the service is indexed, you are back at [[/seo/technical-seo/|technical SEO]].",
          "Map packs and the local results are not a trick you toggle. They are Google showing places. A business with no location and no service area does not need this page."
        ]
      }
    ],
    table: {
      heading: "Local work in the order I would do it",
      headers: ["Step", "Done when", "Do not"],
      rows: [
        ["Profile", "Name, category, and hours match the shop", "Add a keyword to the legal name"],
        ["Site", "One page states the service and the real area", "Generate a page per town"],
        ["Citations", "Major listings use the same phone and address", "Buy a blast of 200 directories"],
        ["Reviews", "Customers left them on their own", "Offer payment for five stars"]
      ]
    },
    faqs: [
      { q: "Do I need a local page if I work online only?", a: "No. A Dhaka address in the footer does not make a worldwide tutorial local. Use local SEO when customers choose you because of where you are or where you travel." },
      { q: "How many Google Business Profiles can I have?", a: "One per real location you staff. A service-area business should not drop a pin on a city it merely wants to rank in. Google’s profile guidelines are the rule, not a marketing blog." },
      { q: "Will more reviews guarantee the map pack?", a: "No. Reviews are part of being a credible local business. They are not a bid. Fake reviews are a policy problem and a trust problem." }
    ],
    sources: [
      { title: "Guidelines for representing your business on Google", url: "https://support.google.com/business/answer/3038177" },
      { title: "Tips to improve your local ranking on Google", url: "https://support.google.com/business/answer/7091" }
    ]
  },
  "seo/ecommerce-seo": {
    h1: "What Is Ecommerce SEO?",
    metaTitle: "Ecommerce SEO",
    metaDescription: "Ecommerce SEO decides which category and product URLs deserve to be indexed. Facets, duplicate products, and thin manufacturer text are the usual leaks.",
    answer: "Ecommerce SEO is the discipline of choosing which shop URLs should be indexed, then writing those pages so a buyer can choose. Category pages explain a range. Product pages describe that product. Filter URLs, color variants, and copied manufacturer text are how a large shop ranks for almost nothing.",
    sections: [
      {
        heading: "Which URLs should exist in the index?",
        paragraphs: [
          "Index a category when people search for the range, and a product when people search for that item. Do not index every combination of size, color, and sort order. Those URLs are useful in the browser and harmful in the index, because they split the same products across dozens of near-duplicates.",
          "Decide the rule in a spreadsheet before you touch a plugin: URL pattern, index or no, and the canonical it should point at. [[/seo/technical-seo/|Technical SEO]] is the mechanism. This page is the shopping decision."
        ]
      },
      {
        heading: "What should the words on the page do?",
        paragraphs: [
          "A category page should help someone narrow the range: who it is for, what differs between the items, and what you would not buy. A paragraph of keywords under the grid does not do that. A product page should say what this item is, in your own words, plus the facts a buyer needs. Pasting the manufacturer’s paragraph onto 400 products creates 400 thin URLs.",
          "Out-of-stock items need a policy. Leaving a dead product indexed with no substitute wastes the URL. Redirecting it to the homepage wastes the intent. Point it at the closest live category or a real replacement when you have one."
        ]
      },
      {
        heading: "How should the shop link to itself?",
        paragraphs: [
          "The menu and the breadcrumbs should reach every category you want indexed, in one or two clicks from the home page. Products should link back to their category. Facets can stay as links for people without being links for indexing, which is a template decision, not a blog post.",
          "If you also publish guides, link a buying guide to the category it supports and the category back to the guide. That is the same cluster idea as the [[/seo/|SEO pillar]], applied to a catalog."
        ]
      }
    ],
    table: {
      heading: "Index decision for a shop URL",
      headers: ["URL type", "Index it when", "Keep it out when"],
      rows: [
        ["Category", "The range matches a real query", "It is an empty or duplicate filter"],
        ["Product", "The copy is about that product", "It repeats the manufacturer and nothing else"],
        ["Facet or sort", "Almost never", "It only reorders the same grid"],
        ["Out of stock", "A real replacement or category exists", "The only target would be the homepage"]
      ]
    },
    faqs: [
      { q: "Should I write a blog to rank a shop?", a: "A guide helps when it answers a question the category cannot, then links to the products. A blog that never connects to the catalog is a second site with no job." },
      { q: "Are product reviews required?", a: "Real reviews help a buyer. Invented ratings are a trust failure and can violate policies. If you have no reviews yet, say so and describe the product clearly." },
      { q: "Do I need a separate page for every keyword variant?", a: "No. “Blue running shoes” and “running shoes blue” are one intent. Extra URLs for word order are how shops create duplicates." }
    ],
    sources: [
      { title: "Google Search Central SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Duplicate content and canonicalization", url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" }
    ]
  },
  "seo/keyword-research": {
    h1: "How Do You Research Keywords?",
    metaTitle: "Keyword Research",
    metaDescription: "Keyword research turns the language people use into a list of URLs. Group by intent, give each intent one page, and treat volume numbers as a clue.",
    answer: "Keyword research is how you learn the words people use for a problem, then decide which problem gets its own URL. A keyword is a clue about language and intent. It is not a trophy, and a volume number is not a promise of traffic.",
    sections: [
      {
        heading: "Where should the language come from?",
        paragraphs: [
          "Start with questions you have already been asked, Search Console queries on a site that has history, and the autocomplete suggestions around those phrases. Paid databases help when you need a rough sense of demand. They are a second source, not the first brain.",
          "The [[/articles/keyword-research.html|keyword research guide]] and the [[/resources/keyword-research-template/|template]] are the worksheet. This page is the rule for filling it in: one row is a query, and a group of rows is a page."
        ]
      },
      {
        heading: "How do you group terms into pages?",
        paragraphs: [
          "Group by the job the searcher wants done. “What is on-page SEO,” “on-page SEO checklist,” and “on-page SEO example” can be one page if the reader needs the same explanation. “On-page SEO” and “technical SEO” are different jobs and different URLs, which is why this site splits them.",
          "If two groups would open with the same paragraph, they are one page. If the second group needs a different table, it is a second page. That test prevents the thin encyclopedia that keyword tools tempt people to publish."
        ],
        bullets: [
          "Label each group: definition, comparison, or procedure.",
          "Pick the query a human would type as the H1, not the highest number.",
          "Note a source you will cite before you draft.",
          "Leave a column for the URL you will actually publish."
        ]
      },
      {
        heading: "What do volume and difficulty fail to tell you?",
        paragraphs: [
          "Volume is a model, and the models disagree. Difficulty is a vendor’s guess about competition, usually built from their own link index. Neither number knows whether you have something to say that a summary of the current top ten would not already say.",
          "I would rather publish a specific page for a modest query than a generic page for a famous one. The famous query is where [[/seo/on-page-seo/|on-page SEO]] goes to die if the draft is only a rearrangement of the first page of results."
        ]
      }
    ],
    table: {
      heading: "From a term to a URL",
      headers: ["You notice", "It means", "Give it"],
      rows: [
        ["A what-is question", "Someone needs a definition", "One opening paragraph that answers it"],
        ["A versus query", "Someone is choosing", "A table with real differences"],
        ["A how-to query", "Someone is trying to finish a task", "Steps and the usual failure"],
        ["Ten phrasings of the same task", "One intent", "One URL, not ten"]
      ]
    },
    faqs: [
      { q: "Can I do keyword research for free?", a: "Yes. Search Console, autocomplete, people-also-ask, and your own inbox are enough to start. A paid tool is justified when those sources stop answering a question you still have." },
      { q: "Should I target zero-volume keywords?", a: "If you know the question is real because customers ask it, write the page. A tool showing zero is often a blind spot, not a proof that nobody cares." },
      { q: "How many keywords per page?", a: "One intent. You can mention the natural phrasings inside it. You should not assign a second, conflicting job to the same URL." }
    ],
    sources: [
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Google Search Console", url: "https://search.google.com/search-console" }
    ]
  },
  "seo/link-building": {
    h1: "How Does Link Building Work?",
    metaTitle: "Link Building",
    metaDescription: "Link building means earning a citation because a page deserves one. Publish the citable page first, then tell the right person. Skip marketplaces and private networks.",
    answer: "Link building, done properly, is publishing a page another site can cite and telling the people who already cover that topic. It is slow. Pages that exist only to hold a keyword rarely deserve a reference, and buying the reference is the pattern Google’s spam policies call abuse.",
    sections: [
      {
        heading: "What has to exist before you ask?",
        paragraphs: [
          "A page with a specific claim, a method, or a dataset someone else would rather link to than rewrite. A generic “what is SEO” article is a hard pitch because the web already has many. A worked checklist, an original comparison with criteria, or a correction of a common mistake is easier to cite.",
          "Link it from your own relevant pages first. [[/seo/off-page-seo/|Off-page SEO]] explains why an orphan URL is a weak ask. [[/seo/on-page-seo/|On-page SEO]] is how you make the page quotable before the email goes out."
        ]
      },
      {
        heading: "Who is worth telling?",
        paragraphs: [
          "People who already publish on the same question and whose readers would be helped by your page. Search the topic, note who is cited, and write to them about the gap you filled. A blast to a purchased list is how good pages get ignored and how spam filters get trained.",
          "Broken-link outreach is fine when you have a real replacement for a dead page and you say so plainly. It is not fine as a script that pretends you stumbled on their 404."
        ]
      },
      {
        heading: "Which tactics does this site refuse?",
        paragraphs: [
          "I will not teach paid link insertions, private blog networks, footer deals, or “niche edits.” Those are link schemes. If a tactic only works when the payment is hidden, it is the wrong tactic.",
          "Digital PR, in the honest sense, is the same as the first section: make something worth mentioning, then offer it to a reporter or a publisher who covers that beat. The mention is a bonus. The page has to stand without it."
        ]
      }
    ],
    table: {
      heading: "Before you send the note",
      headers: ["Question", "If the answer is no", "If the answer is yes"],
      rows: [
        ["Would you cite this page yourself?", "Rewrite it", "Continue"],
        ["Does a page you own already link to it?", "Add that link", "Continue"],
        ["Is the recipient’s site about this topic?", "Do not email them", "Write a short, specific note"],
        ["Are you paying for the link?", "Stop", "You should not be here"]
      ]
    },
    faqs: [
      { q: "How many links do I need?", a: "There is no honest quota. One relevant citation to a page that deserves it beats fifty rented links. Watch whether the page earns impressions after it is indexed, not a link count." },
      { q: "Do internal links count as link building?", a: "They are not off-site votes. They are the part you control, and they should come first. A page with no internal links is not ready for outreach." },
      { q: "Should the anchor text be the exact keyword?", a: "Use the words a person would use to describe the page. An exact-match anchor on every paid link is a footprint, not a strategy." }
    ],
    sources: [
      { title: "Spam policies for Google web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  },
  "seo/seo-tools": {
    h1: "Which SEO Tools Do You Actually Need?",
    metaTitle: "SEO Tools",
    metaDescription: "Start with Search Console, a crawler once the site grows, and a spreadsheet. Paid keyword suites overlap. Pick one when free data stops answering the question.",
    answer: "An SEO tool reports. It does not decide your site structure. The stack that covers a real site is Google Search Console, an analytics tool for what people did after the click, a crawler once you have more than a handful of templates, and a spreadsheet. Paid suites overlap, and this page will not invent a winner.",
    sections: [
      {
        heading: "What is each kind of tool for?",
        paragraphs: [
          "Search Console tells you queries, coverage, and whether Google requested the URL. Analytics tells you on-site behavior, which is a different question. A crawler finds broken links, accidental noindex, and duplicate titles across templates. A keyword database estimates language you cannot see in your own account yet.",
          "[[/articles/best-seo-tools.html|A practical SEO tool stack]] names a sane set without fake rankings. Use this hub when a sales page is pushing a seventh subscription."
        ]
      },
      {
        heading: "When is a paid suite justified?",
        paragraphs: [
          "When you need link data or a demand estimate that Search Console cannot show, and you have a question that changes a publishing decision. “Which of these two intents deserves the next URL?” is a real question. “What is my domain authority this week?” is not.",
          "Ahrefs, Semrush, and Moz overlap. Pick one if you pick any. Running three keyword tools and averaging their numbers is how people delay the draft. I would rather you publish from the [[/resources/keyword-research-template/|keyword template]]."
        ]
      },
      {
        heading: "What should you ignore in a tool report?",
        paragraphs: [
          "Ignore a single score that claims to summarize the site. Ignore “optimize this page” advice that only wants the keyword repeated. Ignore a content grade that has not read the query’s intent.",
          "Keep the rows you can act on this week: URLs excluded from the index, titles that promise the wrong thing, and pages with no internal links. That is an audit, which [[/seo/audits/|SEO audits]] describes. The tool just fetched the evidence."
        ]
      }
    ],
    table: {
      heading: "A tool for each job",
      headers: ["Job", "Start with", "Add a paid tool when"],
      rows: [
        ["Queries and coverage", "Search Console", "You do not. This is the source."],
        ["On-site behavior", "Your analytics", "The question is about ads or paths, not ego traffic"],
        ["Template errors", "A crawler", "The site is larger than you can click"],
        ["Demand and links you do not own", "A spreadsheet of real questions", "A decision is blocked without an estimate"]
      ]
    },
    faqs: [
      { q: "Is there a best SEO tool?", a: "No. There is a best next question. The tool that answers it is the one to open. A leaderboard of tools is usually an affiliate page." },
      { q: "Do AI writing tools count as SEO tools?", a: "They draft and cluster notes. They do not measure your index. [[/ai-search/ai-for-seo/|AI for SEO]] draws that line, and [[/articles/ai-tools-for-marketers.html|AI tools for marketers]] names the editing rule." },
      { q: "Should a beginner buy a suite on day one?", a: "No. Search Console and a spreadsheet will show the first blockers. A suite will show you charts about sites you do not own yet." }
    ],
    sources: [
      { title: "Google Search Console", url: "https://search.google.com/search-console" },
      { title: "PageSpeed Insights", url: "https://pagespeed.web.dev/" }
    ]
  },
  "seo/audits": {
    h1: "How Do You Audit a Site for SEO?",
    metaTitle: "SEO Audits",
    metaDescription: "An SEO audit is a short list of evidence: what is indexed, what errors, which pages share an intent, and which important URLs have no internal links.",
    answer: "An SEO audit is a prioritized list of evidence, not a thick PDF of every toolbar metric. Start with what is indexed, what returns an error, which URLs chase the same query, and which important pages have no internal links. Fix blockers before you polish titles.",
    sections: [
      {
        heading: "What evidence is worth collecting?",
        paragraphs: [
          "From Search Console: coverage exclusions, the queries a URL actually earned, and pages that get impressions with a title that does not match. From a crawl: status codes, noindex, canonical conflicts, and orphan URLs. From the content itself: two pages that would open with the same paragraph.",
          "The [[/resources/seo-audit-checklist/|SEO audit checklist]] is that list in a form you can reuse. I would rather repeat a one-page audit quarterly than commission a novel each year."
        ]
      },
      {
        heading: "How do you put the findings in order?",
        paragraphs: [
          "Blockers first: the URL cannot be fetched or is marked noindex by mistake. Then duplicates: two indexable URLs, one intent. Then internal links. Then titles and openings. A missing synonym in a heading is last, and often it is not a finding at all.",
          "Write the fix as a verb and a URL. “Improve SEO” is not a task. “Remove noindex from the service page and link it from the menu” is a task. [[/seo/technical-seo/|Technical SEO]] and [[/seo/on-page-seo/|on-page SEO]] are the how, once the audit has named the URL."
        ]
      },
      {
        heading: "What do oversized audits get wrong?",
        paragraphs: [
          "They bury the blocker under fifty screenshots of a score. The client, or you, then rewrites blog titles while the canonical loop remains. I have more respect for five findings you will fix this month than for a dashboard you will not open.",
          "If you report the audit, pair it with [[/seo/reporting/|SEO reporting]] so the next month shows whether the fix changed queries, not whether the PDF was long."
        ]
      }
    ],
    table: {
      heading: "Priority, from the top",
      headers: ["Priority", "Evidence", "Typical fix"],
      rows: [
        ["1", "Not fetched, or noindex", "Allow the URL and request indexing after the tag is gone"],
        ["2", "Two URLs, one intent", "Canonical or merge, then one internal link"],
        ["3", "Important page with no links in", "Add a link from the parent hub"],
        ["4", "Title promises a different page", "Rewrite the title and the opening"]
      ]
    },
    faqs: [
      { q: "How often should you audit?", a: "After a migration, a theme change, or a quarter of ordinary publishing. A weekly audit of an unchanged site is a way to avoid writing." },
      { q: "Can an AI audit a site?", a: "It can sort a crawl export and draft the task list. It should not invent findings that are not in the export. You still open the URLs." },
      { q: "Is a competitor audit the same thing?", a: "No. A competitor pass asks which intents they have a page for and you do not. It is input to [[/seo/keyword-research/|keyword research]], not a list of their keywords to copy." }
    ],
    sources: [
      { title: "Google Search Console", url: "https://search.google.com/search-console" },
      { title: "URL inspection and indexing reports", url: "https://support.google.com/webmasters/answer/9012289" }
    ]
  },
  "seo/reporting": {
    h1: "How Should You Report SEO?",
    metaTitle: "SEO Reporting",
    metaDescription: "An SEO report shows which queries and pages changed, what you shipped, and what you will do next. It does not pretend one meta description caused a traffic jump.",
    answer: "A useful SEO report shows three things: which queries and pages moved, what you published or fixed, and what you will do next. Search Console is the source for queries. Analytics is the source for what people did after the click. Mixing them into one vanity total hides the story.",
    sections: [
      {
        heading: "Which numbers belong in the note?",
        paragraphs: [
          "Queries, impressions, and the landing page, for the URLs you actually changed. A sitewide sessions chart is context, not the result of one task. If you cannot attach a change to a URL, do not attach a cause to a spike.",
          "Annotate the date you shipped the fix. Without the date, next month’s chart is a mood. [[/seo/audits/|The audit]] should have named the URL. The report says whether that URL’s queries moved after it was indexed."
        ]
      },
      {
        heading: "What should you refuse to claim?",
        paragraphs: [
          "Refuse “we increased domain authority, therefore revenue.” Authority metrics are not Google’s. Refuse a ranking promise in a monthly note. Refuse adding ad clicks and organic clicks into one “traffic” number and calling it SEO.",
          "[[/marketing/analytics/|Marketing analytics]] is where those sources stay apart on purpose. SEO reporting is the search slice of that habit."
        ]
      },
      {
        heading: "What does a one-page monthly note look like?",
        paragraphs: [
          "Five lines. URLs shipped. Queries that gained or lost impressions on those URLs. Index problems still open. What you will not do next, because it was a scheme or a vanity task. What you will do next, as a verb and a URL.",
          "If a stakeholder wants a 40-page deck, give them the five lines and an appendix. The deck is how findings go unread. The [[/seo/|SEO pillar]] is the map if they need education. The report is the month."
        ]
      }
    ],
    table: {
      heading: "Put each number in its column",
      headers: ["Number", "Source", "Do not say"],
      rows: [
        ["Queries and impressions", "Search Console", "That a title tag alone caused them"],
        ["Clicks to a URL", "Search Console", "That they are sales"],
        ["On-site actions", "Analytics", "That every action was organic"],
        ["Ad spend and ad clicks", "The ad platform", "That this was an SEO result"]
      ]
    },
    faqs: [
      { q: "How often should SEO be reported?", a: "Monthly is enough for most sites. Weekly reports create noise and pressure to invent a cause. Report immediately if a template change drops index coverage." },
      { q: "Should I include keyword rankings from a tracker?", a: "As a hint, if you must. Rankings jump by location and personalization. Impressions and queries on your own URLs are the sturdier story." },
      { q: "What if nothing moved?", a: "Say so. A quiet month after a technical fix is normal, because indexing and demand take time. Inventing a win trains everyone to distrust the next report." }
    ],
    sources: [
      { title: "Google Search Console", url: "https://search.google.com/search-console" },
      { title: "Performance report — Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" }
    ]
  }
};
