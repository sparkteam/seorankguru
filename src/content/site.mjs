export const author = {
  name: "Musfiqur Rahman Shohel",
  shortName: "Musfiqur Rahman Shohel",
  role: "Founder and editor",
  url: "/author/musfiqur-rahman-shohel/",
  email: "info@seorankguru.com",
  formSubmitEmail: "sohelhoo@gmail.com",
  phone: "+88 01302 860166",
  location: "Banasree, Dhaka, Bangladesh",
  sameAs: [
    "https://www.facebook.com/seorankguru",
    "https://www.linkedin.com/company/seo-rank-guru-official/"
  ],
  summary: "Musfiqur Rahman Shohel is the founder of SEO Rank Guru. He publishes practical guides on SEO, digital marketing, blogging, and website visibility from Dhaka.",
  expertise: [
    "Search engine optimization",
    "Digital marketing",
    "Website optimization",
    "Blogging and content planning",
    "Search visibility",
    "Digital business basics"
  ],
  facts: [
    "Founder of SEO Rank Guru",
    "Publishes from Banasree, Dhaka",
    "Online work since 2009, per his earlier profile",
    "Diploma in Web Presence and Implementation, IDB-BISEW",
    "Started in CPA marketing as a business student"
  ],
  story: [
    "Musfiqur Rahman Shohel founded SEO Rank Guru and is the editor behind its guides. The site is published from Banasree, Dhaka, in English, for readers who want plain explanations of search, content, and websites.",
    "An earlier author page on this domain said he began working online in 2009, from Kishoreganj in Bangladesh. It said he started with CPA marketing while studying business, then completed a diploma in Web Presence and Implementation from IDB-BISEW, and spent more than a decade on SEO and digital marketing.",
    "That older page is no longer the live profile. This biography keeps those stated facts and does not add awards, client lists, certifications, traffic totals, or income figures. Project-based help is available through the contact page. Scope and price depend on the site."
  ]
};

const seo = {
  id: "seo",
  nav: "SEO",
  label: "SEO",
  href: "/seo/",
  title: "Search Engine Optimization",
  blurb: "How search engines find pages, and the work you can do on your own site.",
  description: "Learn SEO from the fundamentals: technical setup, on-page content, links, keywords, audits, and reporting.",
  intro: [
    "Search engine optimization is the work of making a website understandable and worth showing in search results. It covers how pages are crawled, how they are indexed, and how a query is matched to a page that answers it.",
    "SEO does not guarantee a ranking. Google’s systems change, competitors publish, and a helpful page can still sit below a better-known source. What you can control is clarity, technical access, internal links, and whether the page deserves to be cited.",
    "Use this section to learn the parts of SEO one at a time. Start with the beginner guide if the vocabulary is new. Use the checklists when you already have a site and need a review order."
  ],
  covers: ["Crawl and index", "On-page content", "Links and mentions", "Keywords and intent", "Audits and reporting"],
  children: [
    {
      slug: "fundamentals",
      title: "SEO Fundamentals",
      description: "What SEO is, how a results page is chosen, and a sensible order for a new site.",
      intro: [
        "SEO fundamentals are the ideas that stay useful when a tool or a tactic goes out of date: crawlable pages, a clear topic, a title that matches the query, and links that help people move through the site.",
        "If you are new, read the beginner guide before you buy software. Most early mistakes are architectural — too many thin pages, no Search Console account, or titles written for a keyword rather than a question."
      ],
      covers: ["What SEO means", "Crawl, index, rank", "Search intent", "A first-month plan", "What to ignore"]
    },
    {
      slug: "technical-seo",
      title: "Technical SEO",
      description: "Make pages crawlable, indexable, fast enough, and free of accidental noindex tags.",
      intro: [
        "Technical SEO is the part of the site machines have to get through before a person ever reads the page. If a URL is blocked, redirected in a loop, or marked noindex by mistake, the writing does not matter yet.",
        "You do not need a perfect lab score to begin. You do need HTTPS, a sitemap of real pages, a robots.txt you understand, and a way to see index coverage in Google Search Console."
      ],
      covers: ["Robots and sitemaps", "Status codes", "Canonicals", "Mobile and HTTPS", "Structured data, used carefully"]
    },
    {
      slug: "on-page-seo",
      title: "On-Page SEO",
      description: "Titles, headings, intent, internal links, and the content on a single URL.",
      intro: [
        "On-page SEO is the work you do on one URL: the title, the heading, the order of the explanation, the links to related pages, and the media. It is not a place to repeat a keyword until the sentence breaks.",
        "Match the page to the reason someone searched. A definition, a comparison, and a tutorial are different pages. Mixing all three into one vague article usually helps none of them."
      ],
      covers: ["Titles and H1s", "Intent", "Headings", "Internal links", "Images and alt text"]
    },
    {
      slug: "off-page-seo",
      title: "Off-Page SEO",
      description: "Mentions, links, and reputation that you do not fully control.",
      intro: [
        "Off-page SEO is everything that points at your site from somewhere else: links, citations, and the reputation of the source. You can earn some of it. You cannot honestly buy your way into trust.",
        "Google’s spam policies restrict link schemes. This hub explains what a useful mention looks like and which shortcuts create risk instead of visibility."
      ],
      covers: ["Links as references", "Mentions", "What not to buy", "Digital PR basics", "How to judge a link"]
    },
    {
      slug: "local-seo",
      title: "Local SEO",
      description: "Help nearby customers find a real business in search and on maps.",
      intro: [
        "Local SEO matters when a person wants a business near them: a clinic, a shop, a studio, a service that visits an address. The page and the business profile need the same name, category, and location.",
        "Start with an accurate Google Business Profile, a page that states the service area without stuffing city names, and reviews you actually received. Do not invent locations you do not serve."
      ],
      covers: ["Business profiles", "Name, address, phone", "Service pages", "Reviews", "Location pages"]
    },
    {
      slug: "ecommerce-seo",
      title: "Ecommerce SEO",
      description: "Category pages, product pages, and the duplicate URLs shops create by accident.",
      intro: [
        "Shops create SEO problems with filters, similar products, and faceted navigation. The useful work is choosing which URLs should be indexed and writing category pages that help a buyer choose.",
        "A product page should describe that product. A category page should explain the range. Thin manufacturer text copied onto hundreds of URLs is a common reason a shop looks large and ranks for little."
      ],
      covers: ["Category pages", "Product copy", "Facets and filters", "Out-of-stock URLs", "Internal linking"]
    },
    {
      slug: "keyword-research",
      title: "Keyword Research",
      description: "Find the language people use, then group it into pages.",
      intro: [
        "A keyword is a clue about language and intent, not a trophy. Research is how you learn what people call the problem, which questions repeat, and which topic deserves its own URL.",
        "You can start with Search Console, autocomplete, and the questions your readers already ask. Paid databases help when you need volume estimates. Treat those numbers as directional."
      ],
      covers: ["Intent types", "Grouping topics", "One page per intent", "Free research methods", "Mapping terms to URLs"]
    },
    {
      slug: "link-building",
      title: "Link Building",
      description: "Earn references with useful pages, and avoid schemes that violate spam policies.",
      intro: [
        "Link building, done properly, is publishing something another site can cite and telling the right people it exists. It is slow. Pages that only exist to host a keyword rarely deserve a reference.",
        "This hub will not teach you how to buy links, hide links, or run private networks. Those patterns are the ones Google’s spam policies describe as abuse."
      ],
      covers: ["Citable assets", "Relevant outreach", "Broken-link opportunities", "Internal links first", "Spam patterns to avoid"]
    },
    {
      slug: "seo-tools",
      title: "SEO Tools",
      description: "What crawlers, keyword tools, and Search Console are each for.",
      intro: [
        "Tools report. They do not decide your site structure. A practical stack is Search Console, an analytics tool, a crawler once the site is larger than a handful of pages, and a spreadsheet.",
        "Paid platforms such as Ahrefs or Semrush overlap. Pick one when free data stops answering the question. This site does not rank tools with invented scores."
      ],
      covers: ["Search Console", "Crawlers", "Keyword data", "Analytics", "When not to add a tool"]
    },
    {
      slug: "audits",
      title: "SEO Audits",
      description: "A repeatable review of indexation, content, and internal links.",
      intro: [
        "An audit is a list of evidence, not a 90-page PDF of every toolbar metric. Start with what is indexed, what returns an error, which pages target the same query, and which important pages have no internal links.",
        "Use the SEO audit checklist alongside this hub. Fix blockers before you rewrite titles. A canonical loop matters more than a synonym in a heading."
      ],
      covers: ["Index coverage", "Duplicate intent", "Internal links", "Template issues", "Prioritizing fixes"]
    },
    {
      slug: "reporting",
      title: "SEO Reporting",
      description: "Report queries, pages, and conversions without pretending every visit was caused by one task.",
      intro: [
        "A useful SEO report shows which queries and pages changed, what was published or fixed, and what you will do next. It does not promise that one meta description caused a traffic jump.",
        "Search Console is the source for queries. Analytics is the source for what people did after the click. Keep the two separate so the story stays honest."
      ],
      covers: ["Queries and pages", "Annotations", "Leading versus lagging numbers", "What not to claim", "A simple monthly note"]
    }
  ]
};

const ai = {
  id: "ai-search",
  nav: "AI & Search",
  label: "AI & Search",
  href: "/ai-search/",
  title: "AI & Search Optimization",
  blurb: "How AI answers relate to ordinary SEO, in Google’s own terms.",
  description: "Understand AI Overviews, answer engines, and generative engine optimization without fake citation promises.",
  intro: [
    "People now ask questions in Google, in ChatGPT, in Gemini, and in other tools that answer in prose. Some of those answers link to web pages. Some do not. The pages that can be found still have to be crawled and indexed where the product uses a search index.",
    "Google’s current documentation says its generative features on Search are grounded in core Search ranking systems. In that document, Google also says that from Search’s point of view, optimizing for generative AI search is still SEO. AEO and GEO are industry terms. They are not a second ranking product you can buy.",
    "This section uses those terms because readers search for them, and it explains the limits. Nothing here promises a citation in an AI answer."
  ],
  covers: ["Google’s own AI guidance", "AEO as a writing practice", "GEO as an industry term", "Citations are not guaranteed", "Content quality"],
  children: [
    {
      slug: "ai-for-seo",
      title: "AI for SEO",
      description: "Where an assistant helps an SEO workflow, and where it invents confidence.",
      intro: [
        "AI is useful in SEO for clustering notes, drafting an outline, explaining a Search Console report, and turning a checklist into a first pass. It is a poor source of unpublished facts, current prices, and claims about what Google’s ranking systems do.",
        "Use it beside primary sources: Google’s documentation, your own crawl, and your own query data. Publish the page you can stand behind after editing."
      ],
      covers: ["Outlines", "Clustering", "Fact checking", "What not to automate", "Disclosure"]
    },
    {
      slug: "aeo",
      title: "AEO (Answer Engine Optimization)",
      description: "Write pages that state a direct answer without discarding ordinary SEO.",
      intro: [
        "Answer engine optimization usually means formatting a page so a question has a clear, accurate answer near the top, with supporting detail underneath. Featured snippets and people-also-ask boxes made this habit familiar. AI answers made the phrase popular again.",
        "A direct answer is a writing choice. It does not force a platform to quote you. Google has said that work aimed at AI search features is still SEO. Treat AEO as clarity, not as a loophole."
      ],
      covers: ["A direct definition", "Question headings", "Supporting detail", "Sources on the page", "No citation guarantee"]
    },
    {
      slug: "geo",
      title: "GEO (Generative Engine Optimization)",
      description: "What the GEO research term means, and what Google says instead.",
      intro: [
        "Generative engine optimization is a phrase from a 2023 research paper, GEO: Generative Engine Optimization, about visibility inside generative answers. Marketers now use GEO for a wide mix of advice, some of it careful and some of it sales language.",
        "Google’s guide to generative AI features says these experiences are rooted in Search systems, and that AEO and GEO are not a separate optimization discipline from Google’s point of view. Use the term when you need to talk to people who use it. Do the underlying work: unique, accurate, crawlable pages."
      ],
      covers: ["The research term", "Google’s position", "Citations and entities", "Original information", "Evaluating GEO services"]
    },
    {
      slug: "optimization",
      title: "AI Search Optimization",
      description: "Practical page habits that help both classic results and AI summaries.",
      intro: [
        "If a system retrieves web pages and then writes an answer, your page has to be retrievable and worth using. That means indexation, a specific claim, evidence, a visible author, and an update when the facts change.",
        "Do not hide text for machines, stuff entities, or publish a page that only summarizes other sites. Google’s guidance favors unique, people-first information over commodity summaries an assistant could regenerate."
      ],
      covers: ["Indexation first", "Specific claims", "Authors and dates", "Updates", "People-first content"]
    },
    {
      slug: "chatgpt-search",
      title: "ChatGPT Search",
      description: "How to think about visibility in chat products that browse the web.",
      intro: [
        "Some chat products browse pages and show links. Their selection methods are not published as a ranking guide, and they change. A page still needs to be reachable, specific, and safe to quote.",
        "Write the same way you would for a careful reader: define the term, answer the question, show the source, and avoid claims you cannot support. There is no special ChatGPT markup that guarantees a mention."
      ],
      covers: ["Browsing versus memory", "Reachable pages", "Quotable facts", "No secret markup", "Brand questions"]
    },
    {
      slug: "google-ai-overviews",
      title: "Google AI Overviews",
      description: "What AI Overviews are, according to Google’s documentation.",
      intro: [
        "AI Overviews are generative features on Google Search. Google’s documentation describes them as grounded in Search results: pages are retrieved, and links in the overview are meant to support the statements.",
        "You do not opt in with a special tag. A page that is not eligible to appear in Search with a snippet is not a candidate. Focus on being indexed, accurate, and useful enough that a link would help the reader."
      ],
      covers: ["What an Overview is", "Grounding and links", "Eligibility", "Query fan-out", "What you cannot force"]
    },
    {
      slug: "ai-content",
      title: "AI Content Optimization",
      description: "Edit AI drafts into pages a person would trust.",
      intro: [
        "Google has said AI-generated content is not banned by default. Scaled content created to manipulate rankings is a different matter, and it is covered by spam policies. The practical test is whether the page is accurate and useful after a person edits it.",
        "A responsible workflow is brief, draft, check every factual sentence, add what only you know, and cite sources. Publishing the draft untouched is how sites fill up with generic paragraphs."
      ],
      covers: ["Allowed versus scaled abuse", "Editing passes", "Original detail", "Citations", "When not to use a draft"]
    },
    {
      slug: "automation",
      title: "AI Automation",
      description: "Repeatable marketing tasks that can be automated, and the approvals they still need.",
      intro: [
        "Automation fits work with a stable input and a checkable output: pulling a Search Console export, resizing images, filing a content brief, or reminding you to update a dated guide.",
        "It does not fit unsupervised publishing. Keep a person on the step where a claim meets a source. Name the tool, but do not let the workflow become a reason to skip reading the page."
      ],
      covers: ["Good candidates", "Human approval", "Brief templates", "Publishing risk", "Simple stacks"]
    }
  ]
};

const blogging = {
  id: "blogging",
  nav: "Blogging",
  label: "Blogging",
  href: "/blogging/",
  title: "Blogging & Affiliate Marketing",
  blurb: "Start a site, plan a niche, and write recommendations you can defend.",
  description: "Guides on starting a blog, content strategy, writing, traffic, monetization, and affiliate marketing.",
  intro: [
    "A blog is a publishing habit on a site you control. It can support a business, a freelance practice, or an affiliate project. The site has to be worth returning to before it is worth monetizing.",
    "This section covers the sequence: choose a subject you can sustain, set up the site, plan topics, write clearly, and only then think about ads, products, or affiliate offers. Profit is possible. It is not a promise of this curriculum."
  ],
  covers: ["Starting", "Niche choice", "Writing", "Strategy", "Honest monetization"],
  children: [
    {
      slug: "start-a-blog",
      title: "Start a Blog",
      description: "The decisions that matter before the first post: purpose, platform, and setup.",
      intro: [
        "Starting a blog is a short list of decisions: who it helps, what it will not cover, which domain name you can keep, and whether WordPress or another platform matches your skills.",
        "Skip the fantasy launch. Publish a small set of useful pages, link them together, and set up Search Console. The start-a-blog guide walks through that order."
      ],
      covers: ["Purpose", "Domain", "Platform", "First posts", "Measurement"]
    },
    {
      slug: "tips",
      title: "Blogging Tips",
      description: "Habits that make a young site easier to read and easier to maintain.",
      intro: [
        "The tips that hold up are ordinary: one idea per page, descriptive titles, dates on time-sensitive posts, and a revision pass a week later when you can see the gaps.",
        "Ignore advice that tells you to publish every day at the cost of accuracy. A smaller archive of pages you can update will age better than a pile of unfinished drafts."
      ],
      covers: ["Titles", "Updates", "Internal links", "Editing", "Publishing pace"]
    },
    {
      slug: "content-writing",
      title: "Content Writing",
      description: "Write explanations, steps, and comparisons in plain English.",
      intro: [
        "Good educational writing names the thing, says who it is for, and shows the step. It uses short sentences when the idea is technical. It does not decorate a thin idea with synonyms.",
        "On this site, writing advice favors examples, tables when a comparison is real, and headings that match the questions a reader arrived with."
      ],
      covers: ["Definitions", "Steps", "Examples", "Tone", "Editing for clarity"]
    },
    {
      slug: "content-strategy",
      title: "Content Strategy",
      description: "Plan clusters of pages instead of isolated posts.",
      intro: [
        "A content strategy is a map: a central guide and the narrower pages that support it. Internal links show the relationship. The calendar is only there to protect the pace.",
        "Build the map from questions, not from a keyword export alone. If two pages would answer the same question, keep one and point the other URL at it."
      ],
      covers: ["Pillar pages", "Clusters", "Briefs", "Calendars", "Pruning"]
    },
    {
      slug: "monetization",
      title: "Blog Monetization",
      description: "Ads, products, services, and affiliates after the site is useful.",
      intro: [
        "Monetization is a business decision layered on a site people already use. Display ads need traffic. Services need trust. Digital products need a specific job to be done. Affiliates need an honest recommendation.",
        "None of these are passive in the way advertisements imply. Pages need updates, offers need support, and disclosures need to stay visible. Treat income as a possible outcome, not as the outline of the article."
      ],
      covers: ["Ads", "Services", "Products", "Affiliates", "Maintenance"]
    },
    {
      slug: "affiliate-marketing",
      title: "Affiliate Marketing",
      description: "Recommend products with criteria, sources, and a clear disclosure.",
      intro: [
        "Affiliate marketing pays a commission when a reader uses your tracked link. The reader should be able to see that relationship before they click. A recommendation still has to say who the product is for and who should skip it.",
        "This site’s affiliate policy forbids invented discounts, fake star ratings, and links that are not labeled. Hosting and tool guides currently explain categories. They do not pretend to be paid reviews."
      ],
      covers: ["Disclosure", "Criteria", "Comparisons", "What not to fake", "Where links belong"]
    },
    {
      slug: "niche-research",
      title: "Niche Research",
      description: "Choose a subject you can keep explaining, not a lottery ticket.",
      intro: [
        "A niche is a subject and an audience. Research asks whether people look for help, whether you can add something that is not a copy, and whether you can stay interested for a year.",
        "Competition is not a reason to quit, and a low-competition label in a tool is not a reason to start. Read the actual results. If every page is a thin affiliate list, there may be room for a clearer explanation — or the topic may not be worth a site."
      ],
      covers: ["Audience", "Demand clues", "Competition", "Your experience", "Scope"]
    },
    {
      slug: "traffic",
      title: "Blog Traffic Growth",
      description: "Compound useful pages, distribution, and measurement.",
      intro: [
        "Traffic grows when more of the right pages exist, they are indexed, and other places point to them. Social posts, newsletters, and partnerships can start that. They do not replace a page that answers the query.",
        "Watch queries and landing pages, not a single vanity total. A spike from an unrelated audience is not the same thing as a page that keeps earning visits."
      ],
      covers: ["Publishing", "Distribution", "Internal links", "Updates", "Reading analytics"]
    }
  ]
};

const web = {
  id: "web",
  nav: "Web & Hosting",
  label: "Web & Hosting",
  href: "/web/",
  title: "WordPress & Web Hosting",
  blurb: "Hosting types, WordPress setup, speed, and security without fake review scores.",
  description: "Learn WordPress, compare hosting types, and improve speed and security with practical criteria.",
  intro: [
    "The site you publish on has to stay online, stay fast enough, and stay yours. This section explains WordPress and the main kinds of hosting: shared, managed WordPress, VPS, and cloud.",
    "Comparisons here are about how the types differ. They are not star ratings of brands, and they do not invent discounts. If a later article includes an affiliate link, the page will say so next to the link."
  ],
  covers: ["WordPress", "Hosting types", "Comparisons", "Speed", "Security"],
  children: [
    {
      slug: "wordpress",
      title: "WordPress",
      description: "What WordPress is and the setup choices that affect SEO.",
      intro: [
        "WordPress is a publishing system. The software is free. Hosting, some themes, and some plugins are not. A clean install with readable permalinks, HTTPS, and a backup is enough to start.",
        "SEO plugins such as Rank Math or Yoast can write titles and sitemaps. They do not rank the site. Use one, learn what it changes, and avoid stacking three plugins that edit the same tags."
      ],
      covers: ["Install", "Permalinks", "Themes", "SEO plugins", "Backups"]
    },
    {
      slug: "themes",
      title: "WordPress Themes",
      description: "Choose a theme you can read, update, and keep fast.",
      intro: [
        "A theme controls presentation. Pick one that is maintained, works with the block editor, and does not require a dozen companion plugins before the homepage loads.",
        "Avoid themes that hide content in sliders or force a layout you will fight. Changing themes later is easier if your content lives in the editor rather than inside theme-only shortcodes."
      ],
      covers: ["Maintenance", "Block editor", "Speed", "Lock-in", "Child themes"]
    },
    {
      slug: "plugins",
      title: "WordPress Plugins",
      description: "Add plugins for a job, then remove the ones you do not use.",
      intro: [
        "Each plugin is code that can slow the site, conflict with another plugin, or become abandoned. Install one when you can name the job it does: backups, forms, caching, redirects, or SEO fields.",
        "Delete plugins you only tried. Inactive plugins can still be a security risk if they are not updated. Keep a short list and write down why each one is there."
      ],
      covers: ["One job each", "Updates", "Inactive plugins", "Forms", "Caching caution"]
    },
    {
      slug: "hosting",
      title: "Web Hosting",
      description: "How to choose hosting using support, backups, price, and location.",
      intro: [
        "Hosting is the computer your site runs on, rented from a company. The right choice depends on traffic, how much server work you will do yourself, and whether you need someone to answer when the site is down.",
        "Compare the renewal price, not only the first invoice. Check backup policy, data-center region, and whether email is included. The hosting guide walks through shared, managed, VPS, and cloud options."
      ],
      covers: ["Shared", "Managed WordPress", "VPS", "Cloud", "Renewals and backups"]
    },
    {
      slug: "hosting-reviews",
      title: "Hosting Reviews",
      description: "How reviews on this site will be written when a host is actually tested.",
      intro: [
        "A hosting review should say what was tested, on which plan, and what happened. It should separate the introductory price from the renewal. It should not award stars the author did not earn with use.",
        "SEO Rank Guru does not currently publish brand-by-brand hosting rankings. This hub explains the standard a future review has to meet, including affiliate disclosure when a referral link exists."
      ],
      covers: ["What was tested", "Pricing honesty", "Support notes", "Affiliate labels", "No invented scores"]
    },
    {
      slug: "hosting-comparisons",
      title: "Hosting Comparisons",
      description: "Compare hosting types with the same questions, not a sponsored winner.",
      intro: [
        "A fair comparison uses the same questions for each option: who manages updates, where the data lives, what the backup is, what happens at renewal, and what you must know to stay secure.",
        "Brand comparisons will wait until there is firsthand use or clearly cited documentation. Until then, compare types. A table of shared versus VPS versus cloud is more honest than a numbered list of ‘best hosts’ assembled from other blogs."
      ],
      covers: ["Same criteria", "Renewal price", "Management", "Limits", "Disclosure"]
    },
    {
      slug: "vps",
      title: "VPS Hosting",
      description: "When a virtual private server is worth the extra responsibility.",
      intro: [
        "A VPS gives you a slice of a server with more control than shared hosting. You, or someone you hire, handle the operating system, the firewall, and the updates.",
        "Choose a VPS when a site has outgrown shared limits and you can maintain it. Do not choose it only because a benchmark looked fast. An unpatched server is a liability."
      ],
      covers: ["Control", "Maintenance", "Cost shape", "Security duty", "When to stay shared"]
    },
    {
      slug: "cloud",
      title: "Cloud Hosting",
      description: "Scalable infrastructure, usage bills, and what beginners should not overbuild.",
      intro: [
        "Cloud hosting can add capacity when traffic rises. The bill can rise too. For a new blog, a managed or shared plan is often enough. Cloud makes sense when you need scaling, staging, or a setup your host’s shared plan cannot do.",
        "Read how bandwidth, storage, and compute are metered before you migrate. A quiet site on a complex cloud stack is extra work without a visitor benefit."
      ],
      covers: ["Scaling", "Metered bills", "Managed cloud", "Migration", "Overbuilding"]
    },
    {
      slug: "performance",
      title: "Website Speed",
      description: "The speed problems that usually matter: images, fonts, and extra scripts.",
      intro: [
        "Speed work starts with measurement. Use a field report if you have traffic, and a lab test to spot huge images, render-blocking files, and third-party scripts.",
        "Compress images, give them width and height, lazy-load below the fold, and be careful with carousels and chat widgets. A fast theme with few plugins beats a pile of optimization plugins fighting each other."
      ],
      covers: ["Images", "Fonts", "Scripts", "Caching", "Core Web Vitals, carefully"]
    },
    {
      slug: "security",
      title: "Website Security",
      description: "Updates, backups, admin hygiene, and HTTPS for WordPress sites.",
      intro: [
        "Most small-site incidents start with an outdated plugin, a reused password, or a backup that was never tested. Security here means the basics you can actually maintain.",
        "Use HTTPS, limit admin accounts, update on a schedule, and store backups somewhere that is not only on the same server. A security plugin is not a substitute for those habits."
      ],
      covers: ["Updates", "Backups", "Logins", "HTTPS", "What a plugin cannot fix"]
    },
    {
      slug: "development",
      title: "Website Development",
      description: "Build sites that editors can change without a developer for every sentence.",
      intro: [
        "Development for a content site should leave publishing in a normal editor. Custom code is justified for layout, performance, and structure — not for trapping the homepage inside a builder nobody can update.",
        "This site itself is static HTML generated from a content library and hosted on Cloudflare Pages. That fits a publication. A shop or a membership site may still need WordPress or another application. Choose the system the next editor can run."
      ],
      covers: ["Editor workflow", "Templates", "Performance", "When WordPress fits", "When static fits"]
    }
  ]
};

const marketing = {
  id: "marketing",
  nav: "Digital Marketing",
  label: "Digital Marketing",
  href: "/marketing/",
  title: "Digital Marketing",
  blurb: "Ads, email, social, video, and analytics for people who also care about search.",
  description: "Introductory guides to Google Ads, Meta ads, email, social, YouTube, analytics, and conversion.",
  intro: [
    "Digital marketing is the set of ways a message meets a person online: search, ads, email, social, and video. SEO is one part. Paid channels rent attention. Owned channels, such as a site and an email list, stay after the campaign ends.",
    "These hubs explain the structure of each channel. They do not promise a return on ad spend. Costs, policies, and interfaces change. Check the platform’s own help center before you spend money."
  ],
  covers: ["Search ads", "Social ads", "Email", "Content", "Measurement"],
  children: [
    {
      slug: "google-ads",
      title: "Google Ads",
      description: "How search ads are structured, and how they differ from SEO.",
      intro: [
        "Google Ads places paid listings on search and other Google properties. You pay for clicks or other actions. The account is organized into campaigns, ad groups, and ads. Keywords and intent still matter, but the bill starts when the campaign does.",
        "Learn the structure before you raise a budget. A beginner guide on this site pairs with Google’s own help documentation. It will not invent a profitable bid."
      ],
      covers: ["Campaign structure", "Intent", "Budgets", "Measurement", "SEO versus ads"]
    },
    {
      slug: "facebook-ads",
      title: "Facebook & Meta Ads",
      description: "Audiences, creative, and the measurement limits of social ads.",
      intro: [
        "Meta ads reach people on Facebook and Instagram based on audiences and creative, not on a keyword in a search box. The offer and the first line of the ad do more work than a hidden interest stack.",
        "Treat reported conversions carefully. Privacy changes mean the dashboard is an estimate. Confirm important actions in your own analytics or store before you scale a budget."
      ],
      covers: ["Audiences", "Creative", "Offers", "Pixel limits", "When search fits better"]
    },
    {
      slug: "social-media",
      title: "Social Media Marketing",
      description: "Use social to distribute useful work, not to replace your site.",
      intro: [
        "Social platforms are rented. A post can travel further than your homepage and then disappear from reach. Use them to meet readers and to point back to a page you control.",
        "Pick one or two networks where your audience already is. A consistent useful post beats a schedule of empty quotes on every network."
      ],
      covers: ["Owned versus rented", "Choosing a network", "Distribution", "Community", "What not to automate blindly"]
    },
    {
      slug: "email",
      title: "Email Marketing",
      description: "Build a list with consent and send notes people asked for.",
      intro: [
        "Email is an owned channel only if the address was given to you for that purpose. Buy nothing that claims to be a list of strangers. Say what you send, and make leaving easy.",
        "A short useful letter outperforms a weekly bundle of unrelated links. This site’s newsletter follows that rule: practical notes, with an unsubscribe path."
      ],
      covers: ["Consent", "What to send", "Expectations", "Unsubscribes", "Measuring replies"]
    },
    {
      slug: "content-marketing",
      title: "Content Marketing",
      description: "Publish material that helps a specific reader take a next step.",
      intro: [
        "Content marketing is publishing with a commercial purpose that is still useful if the reader never buys. The purpose might be trust, an email signup, or a product that solves the problem the article described.",
        "Tie each piece to a reader and a next step. A library with no path is a magazine. A library that only exists to push an offer is an ad. Say which one you are writing."
      ],
      covers: ["Reader and offer", "Next steps", "Distribution", "Repurposing", "Measurement"]
    },
    {
      slug: "youtube",
      title: "YouTube Marketing",
      description: "Titles, descriptions, and how video relates to search.",
      intro: [
        "YouTube is both a social platform and a search engine. Titles and the opening seconds tell a person, and the system, what the video answers. Descriptions can add context and links. They cannot rescue a video that never states the topic.",
        "A video and a written guide can support each other. Embed a video on a page when it truly demonstrates a step. Do not add one only to look modern."
      ],
      covers: ["Titles", "Descriptions", "Thumbnails honestly", "Chapters", "Pairing with articles"]
    },
    {
      slug: "analytics",
      title: "Marketing Analytics",
      description: "Read GA4 and Search Console without mixing up their jobs.",
      intro: [
        "Analytics tells you what happened on the site after a visit. Search Console tells you how Google Search saw the site. Ads platforms tell you what they billed and what they think converted.",
        "Pick a few decisions the numbers should change: which page to update, which query to serve, which campaign to pause. A dashboard that nobody acts on is decoration."
      ],
      covers: ["GA4’s job", "Search Console’s job", "Conversions", "Attribution limits", "A monthly review"]
    },
    {
      slug: "conversion",
      title: "Conversion Optimization",
      description: "Make the next step obvious without tricks.",
      intro: [
        "Conversion work studies the path from a visit to a meaningful action: a signup, a reply, a purchase. Start by making the action visible and the page specific. Test a change when you have enough visits to learn something.",
        "Dark patterns, fake countdown timers, and invented scarcity do not belong in this library. A clear offer and a working form will teach you more."
      ],
      covers: ["One next step", "Forms", "Page clarity", "Tests", "Ethics"]
    }
  ]
};

export const sections = [seo, ai, blogging, web, marketing];

function half(links) {
  const mid = Math.ceil(links.length / 2);
  return [
    { title: "Foundations", links: links.slice(0, mid) },
    { title: "Practice", links: links.slice(mid) }
  ];
}

export const menu = [
  { label: "Home", href: "/" },
  ...sections.map((section) => ({
    label: section.nav,
    href: section.href,
    blurb: section.blurb,
    columns: half(section.children.map((child) => ({ href: `${section.href}${child.slug}/`, label: child.title })))
  })),
  {
    label: "Tools & Resources",
    href: "/tools/",
    blurb: "Tool notes, checklists, templates, and prompts you can use on the page.",
    columns: [
      {
        title: "Tools",
        links: [
          { href: "/tools/", label: "AI Tools" },
          { href: "/seo/seo-tools/", label: "SEO Tools" },
          { href: "/articles/best-seo-tools.html", label: "Free Tools" },
          { href: "/ai-search/automation/", label: "AI Automation" },
          { href: "/blog/", label: "Tutorials" }
        ]
      },
      {
        title: "Library",
        links: [
          { href: "/resources/", label: "Templates" },
          { href: "/resources/seo-audit-checklist/", label: "Checklists" },
          { href: "/resources/prompt-library/", label: "Prompt Library" },
          { href: "/resources/keyword-research-template/", label: "Keyword template" }
        ]
      }
    ]
  },
  { label: "About", href: "/about/" }
];

export const pathways = [
  { title: "SEO for Beginners", text: "What search optimization is, and the first pages to fix.", href: "/seo/fundamentals/" },
  { title: "Learn Blogging from Scratch", text: "Purpose, setup, and a first publishing plan.", href: "/blogging/start-a-blog/" },
  { title: "Build Your First WordPress Website", text: "Hosting, install, permalinks, and a calm setup.", href: "/web/wordpress/" },
  { title: "Master AI Tools for Digital Marketing", text: "Draft with an assistant, then check every claim.", href: "/tools/" },
  { title: "Learn Affiliate Marketing", text: "Recommendations, disclosures, and what not to fake.", href: "/blogging/affiliate-marketing/" },
  { title: "Understand AEO and GEO", text: "Industry terms, and what Google’s docs actually say.", href: "/ai-search/" }
];

export const resources = [
  {
    slug: "seo-audit-checklist",
    path: "/resources/seo-audit-checklist/",
    type: "Checklist",
    title: "SEO Audit Checklist",
    description: "A practical order for reviewing indexation, content overlap, and internal links.",
    intro: "Use this when a site already exists and you need a review that starts with blockers. Check a sample of important URLs, not every parameter variation, unless the site is small enough to crawl completely.",
    groups: [
      { title: "Access", items: ["Confirm HTTPS on the preferred host.", "Open robots.txt and read every Disallow you do not remember adding.", "Submit or check an XML sitemap that lists canonical URLs only.", "Look for redirect chains on the homepage and top templates.", "Check that the preferred version of a page self-canonicals."] },
      { title: "Index", items: ["Review pages in Search Console’s indexing report.", "Spot accidental noindex on templates.", "Find soft 404s and thin tag archives you do not need in the index.", "Note important URLs with zero impressions and ask why."] },
      { title: "Content", items: ["List queries the site already receives.", "Mark pages that target the same intent.", "Read titles and H1s for specificity.", "Check that money pages are linked from the homepage or a hub."] },
      { title: "Experience", items: ["Load key templates on a phone.", "Find images without useful alt text.", "Note third-party scripts that are not required.", "Confirm forms can be submitted and show a success state."] }
    ]
  },
  {
    slug: "keyword-research-template",
    path: "/resources/keyword-research-template/",
    type: "Template",
    title: "Keyword Research Template",
    description: "A table for grouping search language into pages.",
    intro: "Copy the columns into a spreadsheet. One row is one query or question. Group rows that deserve the same URL. Do not create a page for every slight variation.",
    groups: [
      { title: "Columns to copy", intro: "Query, intent (know, compare, do, visit), suggested page, existing URL if any, source of the query, and a note on what the page must answer.", items: ["Query: the words someone types or asks.", "Intent: learn, compare, buy, or find a local business.", "Page type: guide, hub, product, or tool note.", "Existing URL: leave blank if the page does not exist.", "Evidence: Search Console, a customer email, autocomplete, or a paid tool.", "Priority: high only if the page would help a real reader this month."] }
    ]
  },
  {
    slug: "content-brief-template",
    path: "/resources/content-brief-template/",
    type: "Template",
    title: "Content Brief Template",
    description: "A one-page brief so a draft answers the right question.",
    intro: "Fill this in before drafting. A brief is a decision record. It should be short enough that the writer actually uses it.",
    groups: [
      { title: "Brief fields", items: ["Working title and the question it answers.", "Reader: what they already know.", "Search intent in one sentence.", "The answer in two or three sentences.", "Required sections, as H2s.", "Examples or screenshots that must be original.", "Sources to check, with URLs.", "What this page will not cover.", "Internal links to add.", "How you will know the page is outdated."] }
    ]
  },
  {
    slug: "technical-seo-checklist",
    path: "/resources/technical-seo-checklist/",
    type: "Checklist",
    title: "Technical SEO Checklist",
    description: "Crawl, index, and template checks before a content rewrite.",
    intro: "Run this before a redesign or a large content project. Technical mistakes survive a new coat of design if the templates stay the same.",
    groups: [
      { title: "Crawl", items: ["Homepage returns 200 on the canonical host.", "HTTP redirects once to HTTPS.", "www and non-www resolve to one host.", "XML sitemap is reachable and referenced in robots.txt if you use that hint.", "Important resources are not blocked."] },
      { title: "Templates", items: ["One H1 on article and hub templates.", "Canonical tag is present and self-referencing on indexable pages.", "Paginated archives are intentional.", "404s return a real 404 status.", "Old URLs that changed have a single 301."] },
      { title: "Performance basics", items: ["Images have dimensions and useful alt text.", "Below-the-fold images can lazy-load.", "Font files are limited to the weights you use.", "Unused plugins or scripts are removed."] }
    ]
  },
  {
    slug: "website-launch-checklist",
    path: "/resources/website-launch-checklist/",
    type: "Checklist",
    title: "Website Launch Checklist",
    description: "What to verify before a new site or a redesign is treated as live.",
    intro: "Use this the day you point a domain at a new site. Launch day is for broken links and missing redirects, not for a new homepage animation.",
    groups: [
      { title: "Before DNS", items: ["Redirect map for every URL that already has links or impressions.", "Titles and meta descriptions on key templates.", "Contact form delivers to a real inbox.", "Analytics and Search Console properties exist.", "A backup or a previous deploy you can roll back."] },
      { title: "After DNS", items: ["Canonical host loads with HTTPS.", "Old sample URLs redirect once.", "Sitemap and robots.txt match the new site.", "The 404 page does not pretend to be the homepage.", "Remove any noindex that was only for staging."] }
    ]
  },
  {
    slug: "prompt-library",
    path: "/resources/prompt-library/",
    type: "Prompts",
    title: "AI Prompt Library",
    description: "Prompts for outlines, edits, and checks, with a required human review.",
    intro: "These prompts assume you will read the output. They ask an assistant to show uncertainty. They are not instructions to publish raw text, and they do not claim a model will rank a page.",
    groups: [
      { title: "How to use them", items: ["Paste your own notes, not someone else’s article.", "Reject any sentence the model cannot tie to your notes or a source you open.", "Add an example from your experience before publishing.", "Put the date in the prompt when the topic changes quickly."] }
    ],
    prompts: [
      { title: "Outline from questions", when: "You have a topic and a reader, and you need sections.", prompt: "You are helping me outline an educational web page. Reader: [who]. Question the page must answer: [question]. My notes: [paste]. Propose H2s in a logical order. Under each H2, list the facts I still need to verify. Do not invent statistics. Do not promise rankings." },
      { title: "Plain-language edit", when: "A draft is accurate but hard to read.", prompt: "Edit the draft below into clear English for a smart beginner. Keep the meaning. Do not add facts. Shorten long sentences. Mark any sentence that seems unsupported with [check]. Draft: [paste]." },
      { title: "Source check", when: "You want a list of claims to verify before publishing.", prompt: "Read the draft. Extract every factual claim that would need a source. Ignore opinions I label as opinion. Return a checklist with the claim and the kind of source that would support it. Do not invent citations. Draft: [paste]." },
      { title: "Internal link ideas", when: "You have a list of your own URLs.", prompt: "Here is a draft and a list of my existing URLs with titles. Suggest up to five internal links that help the reader, with the anchor text and the reason. Do not suggest links that are only there to repeat a keyword. Draft: [paste]. URLs: [paste]." }
    ]
  },
  {
    slug: "blogging-planner",
    path: "/resources/blogging-planner/",
    type: "Planner",
    title: "Blogging Planner",
    description: "A twelve-week planning sheet for a new or restarted blog.",
    intro: "Plan fewer posts than you think you can write. A finished useful page is the unit that matters. Leave room to update an older URL instead of always starting a new one.",
    groups: [
      { title: "Week zero", items: ["Write the audience and the subject in one sentence.", "List ten questions they ask.", "Choose the three questions you can answer best.", "Set the canonical domain and the analytics properties."] },
      { title: "Each publishing week", items: ["One primary page, or one substantial update.", "Two internal links added to older pages.", "One distribution step: newsletter, social, or a relevant community.", "A note of the query or reader the page is for."] },
      { title: "Once a month", items: ["Read Search Console queries for the new pages.", "Fix one title that does not match the page.", "Remove or merge a page that repeats another.", "Check that contact and signup forms still arrive."] }
    ]
  },
  {
    slug: "marketing-strategy-template",
    path: "/resources/marketing-strategy-template/",
    type: "Template",
    title: "Digital Marketing Strategy Template",
    description: "A short strategy page for a small site or a small business.",
    intro: "Strategy here means choices: who you help, which channel you will not use yet, and how you will know the work mattered. Fill the blanks with your own numbers. Do not copy someone else’s revenue claim.",
    groups: [
      { title: "Fields", items: ["Offer: what you provide and who it is not for.", "Proof you actually have: a process, a sample, a credential you can name. Leave blank rather than invent.", "Primary channel for the next 90 days.", "Owned asset you will build: site pages, email list, or both.", "Leading measure: pages published, emails sent, or ads checked weekly.", "Lagging measure: qualified enquiries, sales, or rankings you will observe without promising.", "Budget ceiling.", "What you will stop doing if it shows no useful signal after the trial."] }
    ]
  }
];

export const policies = [
  {
    path: "/privacy/",
    title: "Privacy Policy",
    description: "How SEO Rank Guru handles visits, contact messages, and newsletter signups.",
    sections: [
      { title: "Who we are", paragraphs: ["SEO Rank Guru is published from Dhaka, Bangladesh. Privacy questions can be sent to info@seorankguru.com."] },
      { title: "Pages you read", paragraphs: ["The site is static and hosted on Cloudflare. Cloudflare processes network data such as IP address as part of delivering the site. Their own policy describes that processing.", "This site does not run advertising cookies and does not sell personal information."] },
      { title: "Forms", paragraphs: ["Contact and newsletter forms are posted to FormSubmit (formsubmit.co), which emails the message to info@seorankguru.com. You should assume the address you submit, and the message, are stored in that inbox.", "The first time the form is used, FormSubmit may ask that inbox to confirm it wants to receive messages. Do not submit passwords or payment card numbers through the form."] },
      { title: "Email", paragraphs: ["If you subscribe, you will receive occasional notes about search, content, and websites. Every message should offer a way to stop. You can also email info@seorankguru.com and ask to be removed."] },
      { title: "This policy", paragraphs: ["This is a plain-language explanation of the current site. It is not a formal legal opinion for every country. If the forms or the host change, this page will be updated."] }
    ]
  },
  {
    path: "/terms/",
    title: "Terms and Conditions",
    description: "The terms for using SEO Rank Guru’s educational guides.",
    sections: [
      { title: "Educational material", paragraphs: ["Guides are for general education. They are not personal, legal, financial, or professional advice for your business. Search systems and ad platforms change. You are responsible for how you apply what you read."] },
      { title: "No ranking or income promise", paragraphs: ["Nothing on this site promises a Google ranking, an AI citation, ad profit, or affiliate income. Examples describe methods. Outcomes depend on your site, your market, and factors you do not control."] },
      { title: "Your use of the site", paragraphs: ["Do not copy whole guides and republish them as your own. You may quote a short passage with a link to the page. Do not misuse the contact form."] },
      { title: "Accounts and offers", paragraphs: ["Tool and hosting pages may describe third-party products. Their prices and features belong to those companies. If a link is an affiliate link, the page will say so. We are not the seller of those products."] },
      { title: "Liability", paragraphs: ["The site is provided as available. To the extent the law allows, SEO Rank Guru is not liable for decisions you make after reading a guide, or for a third-party service linked from a page."] }
    ]
  },
  {
    path: "/affiliate-disclosure/",
    title: "Affiliate Disclosure",
    description: "How SEO Rank Guru will label affiliate links and what it will not invent.",
    sections: [
      { title: "The principle", paragraphs: ["If a link can earn this site a commission, the page will say so near the link. A commission does not change the duty to describe who a product is for and who should avoid it."] },
      { title: "What is true today", paragraphs: ["Guides currently on the site explain categories such as hosting types and SEO tools. They do not use affiliate links unless a sentence on that page says otherwise. There are no invented star ratings, fake countdown discounts, or borrowed testimonials."] },
      { title: "Future reviews", paragraphs: ["A product review will say what was used, what was only read in documentation, and whether a referral link is present. Prices will be checked at the time of writing and described as changeable."] },
      { title: "Ads and sponsorships", paragraphs: ["Sponsored explanations, if they are published later, will be labeled as sponsored. They still have to be useful and accurate. A sponsor does not get a fake comparison that hides alternatives."] }
    ]
  },
  {
    path: "/editorial-policy/",
    title: "Editorial Policy",
    description: "How SEO Rank Guru chooses, writes, and labels educational pages.",
    sections: [
      { title: "What we publish", paragraphs: ["The site publishes explainers, checklists, and category hubs about search, AI-assisted discovery, blogging, WordPress, hosting, and digital marketing. Pages should help a reader do or understand something specific."] },
      { title: "Who is responsible", paragraphs: ["Musfiqur Rahman Shohel is the founder and the named editor. Guides are published in his name. Drafts may be prepared with software tools, including writing assistants. A page is not finished until the claims a reader might rely on have been checked against a source or marked as opinion."] },
      { title: "What we will not invent", paragraphs: ["We do not invent client logos, testimonials, awards, traffic totals, income figures, certifications, product scores, or case-study results. If a number appears, it needs a source on the page or it should not be there."] },
      { title: "Opinion and experience", paragraphs: ["Experience, analysis, and documented facts are different. Pages should make that difference visible. A recommendation is an opinion unless a cited test supports it."] },
      { title: "Related policies", paragraphs: ["See the fact-checking policy, the corrections policy, the content update policy, and the affiliate disclosure."] }
    ]
  },
  {
    path: "/fact-checking/",
    title: "Fact-checking Policy",
    description: "How factual claims are checked before and after publication.",
    sections: [
      { title: "Primary sources first", paragraphs: ["Claims about how Google Search works are checked against Google’s own documentation when a current page exists. Product behavior is checked against the company’s help center. Academic terms such as GEO are tied to the paper that defined them."] },
      { title: "What we avoid", paragraphs: ["We do not treat another blog’s roundup as proof of a statistic. We do not state prices, discounts, or feature lists we have not just confirmed, because they change. If a figure cannot be sourced, it is cut."] },
      { title: "AI drafts", paragraphs: ["Text suggested by a model is treated as unverified. Names, dates, URLs, and descriptions of ranking systems are checked by opening the source. A model’s confidence is not evidence."] },
      { title: "Corrections", paragraphs: ["If a check fails after publication, the page is updated and the corrections policy applies."] }
    ]
  },
  {
    path: "/corrections/",
    title: "Corrections Policy",
    description: "How to report an error and how corrections are shown.",
    sections: [
      { title: "Tell us", paragraphs: ["Email info@seorankguru.com with the page URL, the sentence you believe is wrong, and a source if you have one. You can also use the contact form."] },
      { title: "What we change", paragraphs: ["Factual errors are corrected on the page. The updated date changes when the substance changes. If the error was serious enough that a reader may have acted on it, a short note can be added on the page describing what changed."] },
      { title: "What we do not change silently", paragraphs: ["We do not keep a claim we know is false because it is flattering. Disagreement with an opinion is not always an error. We will still read it."] }
    ]
  },
  {
    path: "/content-updates/",
    title: "Content Update Policy",
    description: "When guides are reviewed and how dates are used.",
    sections: [
      { title: "Two dates", paragraphs: ["Published means the first version of that URL’s current article. Updated means the last time the substance changed. A typo fix may not move the date. A changed recommendation will."] },
      { title: "What gets reviewed", paragraphs: ["Pages about tools, hosting prices, ad platforms, and Google features go out of date fastest. They should be reviewed when the platform’s documentation changes or when a reader reports a stale step.", "Evergreen explanations are updated when the underlying idea changes, not on a calendar for its own sake."] },
      { title: "Older articles", paragraphs: ["Some topics existed on an earlier version of this website. Where a previous publication date is known, the article keeps it. Where the old full text could not be recovered, the page says it is a new guide on that topic rather than pretending to be a word-for-word restoration."] }
    ]
  }
];
