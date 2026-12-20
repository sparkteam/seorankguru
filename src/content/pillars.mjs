export const pillars = {
  seo: {
    h1: "What Is SEO?",
    metaTitle: "What Is SEO? A Practical Guide",
    metaDescription: "SEO is the work of helping search engines find, understand, and show your pages. Learn the parts you control, the order to work in, and the promises to ignore.",
    answer: "SEO (search engine optimization) is the work of making a website easy to crawl, clear to understand, and worth showing for a query. It can bring unpaid visits from search. It does not guarantee a ranking, a traffic total, or a mention in an AI answer.",
    sections: [
      {
        heading: "How does SEO work?",
        paragraphs: [
          "A search engine fetches URLs, stores the ones it chooses to keep, and then picks a result when someone searches. Those three jobs are usually called crawling, indexing, and ranking. You can make the first two easier. You can influence the third by publishing a page that matches the query better than the alternatives. You cannot submit a fee and reserve a position.",
          "Google’s own SEO Starter Guide is the reference for that sequence. Tool companies then add their databases on top: keyword volume, backlink counts, and scores such as Domain Rating or Domain Authority. Those numbers can help you compare sites. They are not Google’s ranking factors, and they are not a lesson plan by themselves.",
          "If the vocabulary is new, read [[/articles/what-is-seo.html|What Is SEO? A Beginner’s Guide]], then use the [[/seo/fundamentals/|SEO fundamentals]] hub as the short map."
        ]
      },
      {
        heading: "What are the parts of SEO?",
        paragraphs: [
          "Split the work by what you can change. Technical SEO is access: status codes, robots rules, sitemaps, canonicals, and mobile HTTPS. On-page SEO is one URL: the title, the headings, the answer, and the links. Keyword research decides which question deserves its own URL. Off-page SEO is reputation you do not fully control: links and mentions from other sites.",
          "Local SEO matters when people search for a business near them. Ecommerce SEO matters when filters and similar products create duplicate URLs. Reporting is how you tell those jobs apart in Search Console, instead of treating one traffic chart as proof that a single edit worked.",
          "The long vendor guides — Ahrefs’ beginner guide, Moz’s beginner guide, and Backlinko’s SEO tutorial — cover this same map, often in nine or more chapters. They are useful. They also lead toward a product, a course, or a gated checklist. Use them for depth. Use the table below when you need to choose the next task on your own site."
        ]
      },
      {
        heading: "What should you do first?",
        paragraphs: [
          "Start with access, then intent, then promotion. A new headline cannot help a URL that is blocked, redirected in a loop, or still marked noindex from a staging site. After the important URLs can be indexed, give each distinct query its own page and link those pages together. Only then is it worth asking another site to cite you.",
          "A practical first month looks like this: add the site to Google Search Console, fix index blockers with the [[/articles/technical-seo-checklist.html|technical SEO checklist]], group topics with the [[/articles/keyword-research.html|keyword research guide]], and review titles and internal links with the [[/articles/on-page-seo.html|on-page SEO guide]]. The [[/resources/seo-audit-checklist/|SEO audit checklist]] is the repeatable version of that review."
        ],
        bullets: [
          "One URL for one intent. A definition, a comparison, and a tutorial should not be the same thin page.",
          "Internal links before outreach. A page nobody can reach from your own site is a weak thing to ask others to cite.",
          "Write the title for the question, then support it. Repeating a keyword until the sentence breaks does not make the page clearer.",
          "Judge the page in Search Console after it is indexed. Impressions and queries come before any story about rankings."
        ]
      },
      {
        heading: "What should you ignore?",
        paragraphs: [
          "Ignore guarantees, rented link packages, and any report that cannot show the query and the URL. Google’s spam policies restrict link schemes, sneaky redirects, and scraped pages. [[/seo/off-page-seo/|Off-page SEO]] and [[/seo/link-building/|link building]] on this site explain mentions you can earn. They do not teach you how to buy links or hide them.",
          "Also ignore the idea that SEO ended because AI answers exist. Google’s guide to generative AI features on Search says those features are grounded in core Search ranking systems, and that optimizing for them is still SEO. The [[/ai-search/|AI search pillar]] explains what that does and does not mean."
        ]
      }
    ],
    table: {
      heading: "Which part of SEO should you work on?",
      headers: ["Part", "What you can change", "Start here"],
      rows: [
        ["Technical", "Whether the URL can be fetched and indexed", "[[/seo/technical-seo/|Technical SEO]]"],
        ["On-page", "Title, headings, the answer, and internal links", "[[/seo/on-page-seo/|On-page SEO]]"],
        ["Keywords", "Which question gets its own URL", "[[/seo/keyword-research/|Keyword research]]"],
        ["Off-page", "Pages worth citing; you cannot force the citation", "[[/seo/off-page-seo/|Off-page SEO]]"],
        ["Local", "Business profile and pages for a real service area", "[[/seo/local-seo/|Local SEO]]"],
        ["Ecommerce", "Which category and product URLs deserve an index", "[[/seo/ecommerce-seo/|Ecommerce SEO]]"],
        ["Measurement", "Queries and pages, kept separate from ad clicks", "[[/seo/reporting/|SEO reporting]]"]
      ]
    },
    faqs: [
      {
        q: "Does SEO guarantee first place on Google?",
        a: "No. Rankings move when other pages improve, when the query changes, and when Google’s systems change. SEO is how you remove obstacles and publish a page that deserves to be retrieved. It is not a reservation."
      },
      {
        q: "How long does SEO take?",
        a: "There is no honest number of days. A new URL can be indexed quickly and still earn no visits. Check index coverage first. Read queries only after the page has been eligible to appear."
      },
      {
        q: "Do I need Ahrefs or Semrush to start?",
        a: "No. Search Console, a browser, and a spreadsheet cover a first audit. A paid keyword or link database helps when you need estimates you cannot see on your own site. [[/articles/best-seo-tools.html|The tool stack guide]] explains that choice without invented scores."
      },
      {
        q: "What is a pillar page?",
        a: "A pillar page defines a broad topic and links to narrower pages that each answer one question. This URL is the SEO pillar. The topic list above is the cluster."
      }
    ],
    sources: [
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Spam policies for Google web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  },
  "ai-search": {
    h1: "What Is AEO and GEO?",
    metaTitle: "AEO vs GEO vs SEO",
    metaDescription: "AEO and GEO are industry names for visibility in AI answers. Google says that work is still SEO. See what to change on a page, and what nobody can sell you.",
    answer: "AEO (answer engine optimization) means writing so a question has a direct, accurate answer. GEO (generative engine optimization) is an industry name for being mentioned inside an AI-written answer. On Google Search, that work is still SEO: the page has to be indexed, specific, and useful enough to retrieve.",
    sections: [
      {
        heading: "What does Google say about AEO and GEO?",
        paragraphs: [
          "Google’s guide to generative AI features on Search says those features are rooted in core Search ranking and quality systems. It describes retrieval-augmented generation: the systems retrieve web pages from the Search index, then use passages from those pages when they write an answer and show links. It also describes query fan-out, where the model issues related searches to gather more pages.",
          "In the same guide, Google says that from Search’s point of view, optimizing for generative AI search is still SEO. AEO and GEO are labels you will see in marketing. They are not a second Google product with its own submission form.",
          "Read the comparison in [[/articles/seo-vs-aeo-geo.html|SEO vs AEO vs GEO]], then the shorter definitions [[/articles/what-is-aeo.html|What Is AEO?]] and [[/articles/what-is-geo.html|What Is GEO?]]. The GEO name also comes from a 2023 research paper. The paper is an experiment about generative answers, not a Google ranking manual."
        ]
      },
      {
        heading: "How do AI answers choose pages?",
        paragraphs: [
          "Where an answer is grounded in live search, your page is a candidate only if it can be retrieved. A blocked URL, a duplicate, or a page with noindex cannot support a link in that answer. Where a chat product browses, the same rule holds: the page has to be reachable and specific enough to quote. Where a product answers from memory or a private index, you may not be able to influence it at all.",
          "Many agency pages collapse those cases into one promise: follow a GEO checklist and ChatGPT, Perplexity, Gemini, and AI Overviews will cite you. They cannot know that. Selection methods are not published as a stable ranking guide, and they change. [[/ai-search/google-ai-overviews/|Google AI Overviews]] and [[/ai-search/chatgpt-search/|ChatGPT Search]] on this site keep those products separate."
        ]
      },
      {
        heading: "How do you write a page that is easy to quote?",
        paragraphs: [
          "Put the definition in the opening sentences. Use the question as a heading. Follow it with the detail, a table when you are comparing, and the source of any non-obvious claim. Name the author and the update date. Add something the reader cannot get from a summary of other blogs: a decision, a limit, or a worked example from the site itself.",
          "Google’s guide favors unique, people-first information over commodity summaries an assistant could regenerate. Rewriting Ahrefs or a GEO agency in your own words is still a commodity page. [[/articles/optimize-for-ai-search.html|How to Optimize Content for AI Search]] is the page-level checklist. [[/ai-search/optimization/|AI search optimization]] is the hub."
        ],
        bullets: [
          "Answer first, then explain. A heading that hides the answer until paragraph eight is harder to quote and harder to scan.",
          "One claim per passage. A paragraph that mixes a definition, a statistic, and a pitch is a poor source.",
          "Cite the document, not a screenshot of a guru. Prices, policies, and product names go stale.",
          "Keep the page indexed. Clarity on a URL that search engines are told to skip helps no one."
        ]
      },
      {
        heading: "What should you not buy?",
        paragraphs: [
          "Do not buy a guarantee of AI citations, a secret schema type for ChatGPT, or a service that treats AEO as a loophole around ordinary SEO. Google’s guide points readers who are evaluating third-party AEO or GEO advice back to its own caution about third-party SEO claims.",
          "An assistant can cluster notes and draft an outline. It should not invent the facts you publish. [[/articles/ai-tools-for-marketers.html|AI Tools for Marketers]] and the [[/ai-search/ai-for-seo/|AI for SEO]] hub cover that split. [[/ai-search/ai-content/|AI content]] is about editing a draft until a person can stand behind it."
        ]
      }
    ],
    table: {
      heading: "SEO vs AEO vs GEO",
      headers: ["Name", "What people mean", "What you can do", "What you cannot buy"],
      rows: [
        ["SEO", "Be a useful result in search", "Make the URL crawlable and worth showing", "A ranking"],
        ["AEO", "Be easy to lift into a short answer", "State the answer in plain sentences under the question", "A snippet or an AI Overview quote"],
        ["GEO", "Be named inside a generated answer", "Publish specific, sourced, original detail", "A citation in ChatGPT, Gemini, or Perplexity"]
      ]
    },
    faqs: [
      {
        q: "Is GEO a Google ranking system?",
        a: "No. GEO is an industry and research term. Google’s documentation treats optimization for its generative Search features as SEO, because those features rely on Search ranking systems."
      },
      {
        q: "Will question headings and a FAQ get me cited?",
        a: "They make a page easier to read and easier to quote. They do not force a citation. A clear answer on a weak or unreachable page still loses to a better source."
      },
      {
        q: "Should I optimize for AI and ignore classic SEO?",
        a: "No. If the answer is grounded in a search index, classic access and quality work is the way in. Skipping indexation to chase a chat mention leaves the page out of the retrieval step."
      },
      {
        q: "What is the difference between this page and a GEO agency guide?",
        a: "Agency guides often sell a citation program. This page separates the label, Google’s stated position, and the page work you can finish this week. It does not promise a mention."
      }
    ],
    sources: [
      { title: "Google’s guide to optimizing for generative AI features on Google Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
      { title: "Attribution and factuality in Search generative AI features", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality" },
      { title: "GEO: Generative Engine Optimization (Aggarwal et al.)", url: "https://arxiv.org/abs/2311.09735" },
      { title: "Google Search’s guidance about AI-generated content", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" }
    ]
  },
  blogging: {
    h1: "How to Start a Blog",
    metaTitle: "How to Start a Blog",
    metaDescription: "Start a blog with a reader, a platform, and a few useful pages. Traffic and monetization come after the site is worth returning to.",
    answer: "A blog is a website you control, with articles you can update. Starting one means choosing who it helps, publishing a small set of pages that answer different questions, and connecting those pages with links. Ads, affiliates, and products come after there is something worth recommending.",
    sections: [
      {
        heading: "What should you decide before you pay for hosting?",
        paragraphs: [
          "Decide the reader and the job of the site. A blog can support a business, a freelance practice, or a publishing project. Those are different sites. A business blog answers questions that lead to the offer. A publishing blog has to be useful even when there is nothing for sale.",
          "Pick a subject you can keep explaining for a year. A tiny topic with no questions is not a strategy, and a topic you chose only because a tool showed a high volume number usually produces generic posts. The [[/blogging/niche-research/|niche research]] hub is that decision. The [[/articles/start-a-blog.html|how to start a blog]] article is the setup sequence: purpose, domain, platform, first posts, measurement.",
          "Popular start-a-blog guides from hosting companies are often a shop window for a plan and an affiliate link. Use them to compare a current price. Do not treat their income screenshots as a forecast for your site. This page does not invent revenue."
        ]
      },
      {
        heading: "Which pages should exist in the first month?",
        paragraphs: [
          "Publish less, and make each URL do one job. You need a homepage, an about page, a contact page, and a handful of articles that do not all target the same question. Four strong articles will teach you more than forty thin ones.",
          "Link them. A new post should point to the pillar or the related guide a reader needs next, and that guide should point back when it is relevant. [[/blogging/content-strategy/|Content strategy]] is how you choose the set. [[/blogging/content-writing/|Content writing]] is how you draft a page a person can finish."
        ],
        bullets: [
          "One question per URL. “How to start” and “how to monetize” are different searches.",
          "Say who the page is for in the first paragraph. A definition buried under a story is easy to skip.",
          "Add an author and a date. Anonymous, undated posts are harder to trust and harder to update.",
          "Set up Search Console before you judge the launch. Zero indexed pages is a setup problem, not a niche problem."
        ]
      },
      {
        heading: "How does a blog get traffic?",
        paragraphs: [
          "Search traffic comes from pages that match a query and can be indexed. A newsletter and social posts can introduce those pages to people who do not search yet. They do not replace the page. A viral post that brings the wrong audience will not look like growth once you read the queries.",
          "[[/blogging/traffic/|Blog traffic]] covers distribution without pretending a single tactic compounds forever. [[/blogging/tips/|Blogging tips]] is the maintenance habit: updates, internal links, and fewer orphan posts. [[/articles/best-seo-blogs.html|SEO publications worth reading]] lists primary sources, not a ranked list of blogs we scored."
        ]
      },
      {
        heading: "When should a blog make money?",
        paragraphs: [
          "Monetize after a reader can act on the recommendation. Affiliate marketing means you may earn a commission if someone uses your link. The page has to say that, and the recommendation has to be one you can explain. Invented reviews and fake discounts are how a young site loses trust.",
          "[[/blogging/monetization/|Blog monetization]] is the order of options. [[/blogging/affiliate-marketing/|Affiliate marketing]] is the disclosure rule. Neither page promises an income."
        ]
      }
    ],
    table: {
      heading: "A first month that does not depend on a viral post",
      headers: ["Week", "Work", "Done when"],
      rows: [
        ["1", "Reader, subject, domain, platform", "You can publish on HTTPS"],
        ["2", "About, contact, and four outlines", "Each outline is one question"],
        ["3", "Publish and link the pages", "Every article links to a related URL"],
        ["4", "Search Console and a fix list", "You can see index coverage and queries"]
      ]
    },
    faqs: [
      {
        q: "Should I use WordPress?",
        a: "WordPress.org on a host you control is the usual choice when you want to own the files and change themes later. A hosted builder is reasonable if you will not maintain updates. The [[/web/|WordPress and hosting pillar]] compares the types."
      },
      {
        q: "How often should I publish?",
        a: "Use a pace you can edit. A weekly post you update beats a daily streak of unedited drafts. Search systems do not owe you traffic for frequency."
      },
      {
        q: "Do I need a niche?",
        a: "You need a subject you can explain with specifics. “Make money online” is a crowd. A clear reader and a clear job for the site beat a keyword you cannot write about twice."
      },
      {
        q: "Why do other start-a-blog guides talk about income first?",
        a: "Many of them are affiliate pages for hosting. Income stories sell the click. They are not evidence that your site will earn the same amount."
      }
    ],
    sources: [
      { title: "Creating helpful, reliable, people-first content — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "WordPress.org", url: "https://wordpress.org/" }
    ]
  },
  web: {
    h1: "WordPress and Web Hosting",
    metaTitle: "WordPress and Web Hosting Guide",
    metaDescription: "Choose WordPress and a hosting type by the job they do. Compare shared, managed, VPS, and cloud hosting without invented review scores.",
    answer: "WordPress is free software for publishing a website. Web hosting is the service that stores that software and answers requests. Pick the hosting type by who will apply updates and how much traffic you expect. A star rating does not make that choice.",
    sections: [
      {
        heading: "What is the difference between WordPress.org and WordPress.com?",
        paragraphs: [
          "WordPress.org is the software. You put it on hosting, and you are responsible for updates, backups, and the theme. WordPress.com is a company that hosts WordPress for you on its own plans. The software can look the same. The bill, the plugins you may install, and the export path are not the same.",
          "For a site you plan to grow as a publisher, the usual path is WordPress.org on hosting you can leave. [[/web/wordpress/|WordPress]] explains the setup choices that affect SEO. [[/articles/wordpress-setup.html|How to Set Up WordPress]] is the install order: HTTPS, permalinks, a backup, and one SEO plugin if you want help with titles and the sitemap."
        ]
      },
      {
        heading: "How do you choose web hosting?",
        paragraphs: [
          "Choose the type before the brand. Shared hosting puts many sites on one server and fits a new brochure or blog. Managed WordPress hosting costs more and takes some of the stack off your list. A VPS gives you a virtual server you must administer. Cloud hosting fits variable load when someone on the project understands the bill.",
          "Brand roundups from Kinsta, Hostinger, Cloudways, and similar companies rank because people search for names and prices. Those prices change, and the comparison is often paid for with affiliate links. Use a current roundup to check a price. Use [[/articles/choose-web-hosting.html|How to Choose Web Hosting]] and [[/web/hosting-comparisons/|hosting comparisons]] to decide the type. This site does not publish star scores or invented discounts. [[/web/hosting-reviews/|Hosting reviews]] says what a review would need before it could be fair.",
          "[[/web/vps/|VPS]] and [[/web/cloud/|cloud hosting]] are the two types people buy too early, usually because a comparison table made them look more professional."
        ]
      },
      {
        heading: "What has to be true on the first day?",
        paragraphs: [
          "The canonical host should load with HTTPS. Permalinks should be readable. You should have a backup you have actually restored once, or a previous deploy you can roll back. Themes and plugins you do not understand are how a new WordPress site gets slow and unsafe.",
          "[[/web/themes/|Themes]] and [[/web/plugins/|plugins]] cover that restraint. [[/web/performance/|Website speed]] treats a lab score as a clue, not a trophy. [[/web/security/|Website security]] is updates, few admin users, and a restore you have tried. [[/web/development/|Website development]] is when a custom build fits better than another plugin."
        ],
        bullets: [
          "Use one SEO plugin, not three. They edit the same tags and fight.",
          "Keep content in the editor. Theme-only shortcodes make a redesign expensive.",
          "Compress images before you chase a perfect speed number.",
          "Remove staging noindex and a leftover coming-soon plugin before you judge traffic."
        ]
      },
      {
        heading: "Does the software rank the site?",
        paragraphs: [
          "WordPress does not confer rankings. A clean URL, a fast enough page, and a useful article do the work. An SEO plugin can write the title tag and the XML sitemap. It cannot make a thin page deserve a visit. Pair this pillar with [[/seo/|What Is SEO?]] once the site is online."
        ]
      }
    ],
    table: {
      heading: "Hosting types, without a winner badge",
      headers: ["Type", "Fits", "You still handle"],
      rows: [
        ["Shared", "A new blog or brochure site", "Updates, and a backup you trust"],
        ["Managed WordPress", "You want the host to run the stack", "Content and the plugins you add"],
        ["VPS", "You can administer a server", "Patches, firewall, and restores"],
        ["Cloud", "Load changes and someone owns the architecture", "Cost control and configuration"]
      ]
    },
    faqs: [
      {
        q: "Is WordPress good for SEO?",
        a: "It can be. The software is capable of clean HTML, readable URLs, and structured content. Rankings come from indexation and the page itself, not from the logo in the admin bar."
      },
      {
        q: "Which host is the best?",
        a: "There is no best host for every site. Match the type to your skills and the size of the site, then compare current prices and the exit path. A sponsored badge is not a test."
      },
      {
        q: "How many plugins do I need?",
        a: "As few as you can name. A backup, a cache if the host does not provide one, and one SEO plugin are enough for most new sites. Add others when you have a job for them."
      },
      {
        q: "Why do hosting reviews all recommend a different brand?",
        a: "The pages are often affiliate articles. The recommended brand is the one that pays that site. Read the criteria, then check the price on the host’s own site."
      }
    ],
    sources: [
      { title: "WordPress.org", url: "https://wordpress.org/" },
      { title: "WordPress documentation", url: "https://wordpress.org/documentation/" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },
  marketing: {
    h1: "What Is Digital Marketing?",
    metaTitle: "What Is Digital Marketing?",
    metaDescription: "Digital marketing is how you reach people online through search, ads, email, social, and video. Learn which attention you own and which you rent.",
    answer: "Digital marketing is the work of reaching people through online channels and measuring what they do next. A website and its search visibility are attention you can keep. Ads are attention you rent until the budget stops. Email sits in between, if people chose to hear from you. No channel guarantees sales.",
    sections: [
      {
        heading: "Which channels are actually different?",
        paragraphs: [
          "The names overlap in course brochures. The cost model does not. SEO and content leave a page on your site. Google Ads and Meta ads stop sending people when you stop paying. Social reach belongs to the platform. YouTube leaves a video on a channel you can lose if you break the rules. Email leaves a list only when the address was collected with consent and you can export it.",
          "HubSpot’s guides and digital-marketing course sites are strong at listing every channel, then offering a CRM trial or a syllabus. Use those when you need a term defined. Use this page when you need to choose one channel to fund. [[/articles/small-business-digital-marketing.html|How small businesses benefit from digital marketing]] is the smaller version of that choice."
        ]
      },
      {
        heading: "Where should a small business start?",
        paragraphs: [
          "Start with a page that states the offer, a way to be contacted, and one acquisition channel you can watch. That channel is often unpaid search if people already look for the service, or a small ads test if they will not find you by searching. Doing SEO, Meta ads, a daily social calendar, YouTube, and a newsletter in the same week usually means none of them is measured.",
          "[[/marketing/content-marketing/|Content marketing]] is the owned-page channel. [[/articles/google-ads-beginners.html|Google Ads for Beginners]] and [[/marketing/google-ads/|Google Ads]] explain campaign structure without a magic bid. [[/marketing/facebook-ads/|Meta ads]] is the audience-and-creative version. [[/marketing/email/|Email]], [[/marketing/social-media/|social]], and [[/marketing/youtube/|YouTube]] are the channels to add when the first one has a working offer."
        ],
        bullets: [
          "Write the offer in one sentence before you open an ad account.",
          "Send paid traffic to a specific page, not a vague homepage.",
          "Keep Search Console queries separate from ad clicks. They are different systems.",
          "Add a second channel only after you can say what the first one cost and what action it produced."
        ]
      },
      {
        heading: "How does SEO fit inside digital marketing?",
        paragraphs: [
          "SEO is the unpaid search slice of digital marketing. It compounds only while the pages stay indexed and useful. Ads can cover the same queries immediately and disappear the day you pause them. Running both is normal. Adding their visits into one “results” number hides which one paid for itself.",
          "The [[/seo/|SEO pillar]] is the full map of that slice. This page only needs the distinction: owned search versus rented placement."
        ]
      },
      {
        heading: "How do you know a channel worked?",
        paragraphs: [
          "Pick one action before the campaign: a reply, a booking, a purchase, a qualified signup. Analytics can show what happened on the site. The ad platform shows what it charged. Neither one, alone, is profit. [[/marketing/analytics/|Marketing analytics]] keeps those sources apart. [[/marketing/conversion/|Conversion]] is the page work that makes the next step obvious, without fake timers or invented scarcity."
        ]
      }
    ],
    table: {
      heading: "What you pay for, and what you keep",
      headers: ["Channel", "You pay with", "You keep"],
      rows: [
        ["SEO and content", "Time and production", "The pages, if the site stays yours"],
        ["Google or Meta ads", "Budget per click or view", "The lesson, not the traffic"],
        ["Email", "A tool, after people opt in", "The list, if you can export it"],
        ["Social", "Time, plus ads if you boost", "The account, not the reach"],
        ["YouTube", "Production time", "The videos, while the channel stays in good standing"]
      ]
    },
    faqs: [
      {
        q: "Is digital marketing the same as SEO?",
        a: "No. SEO is one channel inside it. Digital marketing also includes ads, email, social, video, and the measurement that ties them to an action."
      },
      {
        q: "How much should I spend on ads?",
        a: "Start with an amount you can lose while you learn the interface and the offer. A larger budget does not fix a page that asks for the wrong action. [[/articles/google-ads-beginners.html|The Google Ads guide]] covers structure, not a profitable bid."
      },
      {
        q: "What should I measure first?",
        a: "The action you asked for, and the cost of getting a person to that page. A large reach number from the wrong audience is not progress."
      },
      {
        q: "Why is this shorter than a digital marketing course?",
        a: "A course sells time in every channel. A small site needs a map and one next step. The hubs below are the chapters. Take them when that channel is actually the one you are using."
      }
    ],
    sources: [
      { title: "Google Ads Help", url: "https://support.google.com/google-ads" },
      { title: "Google Search Console", url: "https://search.google.com/search-console" },
      { title: "Creating helpful, reliable, people-first content — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  }
};
