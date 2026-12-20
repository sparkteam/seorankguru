export const webClusters = {
  "web/wordpress": {
    h1: "What Is WordPress, for SEO?",
    metaTitle: "WordPress SEO Setup",
    metaDescription: "WordPress is free publishing software. It does not rank a site. A clean install means HTTPS, readable permalinks, a backup, and one SEO plugin at most.",
    answer: "WordPress is free software for publishing a site. Hosting, some themes, and some plugins are not free. WordPress does not confer rankings. A clean install is HTTPS, readable permalinks, a backup you have restored once, and at most one plugin editing titles and the sitemap.",
    sections: [
      {
        heading: "Which WordPress are you installing?",
        paragraphs: [
          "WordPress.org is the software you put on hosting you can leave. WordPress.com is a hosted service with its own plans and limits. They look similar in the editor and differ in plugins, export, and the bill. For a site you intend to grow as a publisher, I start with the software on a host.",
          "[[/articles/wordpress-setup.html|How to set up WordPress]] is the install order. [[/web/|The hosting pillar]] is the choice of server before you install anything."
        ]
      },
      {
        heading: "What setup choices affect search?",
        paragraphs: [
          "The site should answer on one host, with HTTPS. Permalinks should be words, not query strings. A coming-soon plugin or a leftover noindex must be gone before you judge traffic. Search Console should see the sitemap the SEO plugin writes, and you should know that the plugin did not also noindex the whole site.",
          "Rank Math or Yoast can write titles and the sitemap. They do not rank the site. Use one. Two plugins editing the same tags will fight, and you will not know which title Google received."
        ],
        bullets: [
          "Block search engines only on a staging copy.",
          "Delete unused themes and plugins. They are an update surface.",
          "Keep content in blocks, not in theme shortcodes you cannot export.",
          "Set a backup before you install a page builder “just to try.”"
        ]
      },
      {
        heading: "When is WordPress the wrong tool?",
        paragraphs: [
          "When the site is a handful of pages that rarely change and you are comfortable shipping static files. This site is that case. WordPress is the right tool when you want an editor, accounts, and a plugin ecosystem you are willing to maintain.",
          "[[/web/development/|Website development]] is the fork. [[/web/security/|Security]] and [[/web/performance/|speed]] are the costs of choosing the ecosystem and then neglecting it."
        ]
      }
    ],
    table: {
      heading: "Install day, in order",
      headers: ["Do", "So that", "Skip"],
      rows: [
        ["HTTPS and one hostname", "You do not split the index", "Leaving HTTP live beside it"],
        ["Readable permalinks", "URLs describe the page", "Dates in every slug if you will update the page for years"],
        ["One SEO plugin", "Titles and the sitemap have one author", "A second plugin “for schema”"],
        ["A tested backup", "A bad plugin is reversible", "A backup you have never restored"]
      ]
    },
    faqs: [
      { q: "Is WordPress good for SEO?", a: "It can emit clean HTML, readable URLs, and a sitemap. Rankings come from indexation and the page. The logo in the admin bar is not a factor." },
      { q: "Do I need a page builder?", a: "The block editor is enough for most guides. A builder is justified when a designer must own a layout you cannot do in blocks. It is not justified as an SEO tool." },
      { q: "How often should I update?", a: "When a core, theme, or plugin update is out, after you know you can roll back. Delaying security updates to “keep things stable” is how sites get compromised." }
    ],
    sources: [
      { title: "WordPress documentation", url: "https://wordpress.org/documentation/" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },
  "web/themes": {
    h1: "How Do You Choose a WordPress Theme?",
    metaTitle: "WordPress Themes",
    metaDescription: "Choose a theme that is maintained, works with the block editor, and does not need a dozen companion plugins before the homepage loads.",
    answer: "Choose a WordPress theme that is still maintained, works with the block editor, and shows the words of the page without a slider or a pile of companion plugins. A theme controls presentation. It should not own your content, and it does not rank the site.",
    sections: [
      {
        heading: "What should you test before you commit?",
        paragraphs: [
          "Install it on a staging copy. Write one real article in the block editor. View the HTML and see whether the article text is actually in the page, not painted into an image or hidden in a tab. Click around on a phone. If the theme demands its own page builder before you can publish a paragraph, walk away.",
          "[[/web/performance/|Speed]] will suffer if the theme loads every demo script. [[/web/wordpress/|The WordPress setup]] should stay boring. A theme is not the moment to make it fragile."
        ]
      },
      {
        heading: "How do themes trap content?",
        paragraphs: [
          "Shortcodes and theme-only blocks look fine until you switch themes and the pages turn into bracketed junk. Keep the article in core blocks. Use the theme for header, footer, and layout. If a redesign would require rewriting every post, the theme owns you.",
          "Demo imports that create 30 pages of lorem ipsum are an index problem waiting to happen. Delete them before you connect Search Console. [[/seo/technical-seo/|Technical SEO]] starts with not indexing the demo."
        ]
      },
      {
        heading: "What about multipurpose themes with a SEO claim?",
        paragraphs: [
          "A theme can be light and accessible, which helps people and avoids a slow template. It cannot “SEO optimize” a thin page. Treat a sales bullet that says the theme is SEO-ready as decoration.",
          "[[/web/plugins/|Plugins]] are the next place people add weight. Pick the theme first so you are not installing a plugin to undo the theme."
        ]
      }
    ],
    table: {
      heading: "A theme you can keep",
      headers: ["Check", "Yes", "No"],
      rows: [
        ["Updates in the last few months", "Someone is maintaining it", "It is a 2019 demo"],
        ["Block editor", "You can write without a builder", "The article lives in a proprietary shortcode"],
        ["Default homepage", "It is fast enough to read", "It loads sliders, fonts, and chat on every URL"],
        ["Export", "Content survives a switch", "Switching themes destroys the posts"]
      ]
    },
    faqs: [
      { q: "Are free themes safe?", a: "Themes on WordPress.org are reviewed. A nulled “pro” theme from a random download is not free. It is a malware risk. Pay the author or use a maintained free theme." },
      { q: "Should the theme match a niche?", a: "The layout should make reading easy. A theme marketed to your industry is not more relevant to Google. The words are." },
      { q: "How often can I change themes?", a: "Rarely, and only after you know the content is in core blocks. Frequent theme swaps are how sites break CSS and lose a weekend." }
    ],
    sources: [
      { title: "WordPress theme directory", url: "https://wordpress.org/themes/" },
      { title: "Theme handbook", url: "https://developer.wordpress.org/themes/" }
    ]
  },
  "web/plugins": {
    h1: "How Many WordPress Plugins Do You Need?",
    metaTitle: "WordPress Plugins",
    metaDescription: "Use as few plugins as you can name: a backup, a cache if the host lacks one, and one SEO plugin. Do not stack plugins that edit the same tags.",
    answer: "Use as few WordPress plugins as you can name out loud. A new site usually needs a backup, a cache if the host does not provide one, and one SEO plugin. Every extra plugin is an update, a conflict, and a possible slowdown. Three SEO plugins is a bug, not a stack.",
    sections: [
      {
        heading: "What is a plugin allowed to do?",
        paragraphs: [
          "One job you can describe. Backups copy the site. A cache stores a rendered page. An SEO plugin writes the title and the sitemap. If you cannot say the job, you do not need the plugin yet.",
          "[[/web/wordpress/|WordPress setup]] already asked for one SEO plugin. This page is the restraint after that. [[/web/security/|Security]] is why abandoned plugins are not a neutral leftover."
        ]
      },
      {
        heading: "Which combinations fight?",
        paragraphs: [
          "Two SEO plugins. Two caches. A security plugin that also caches and an SEO plugin that also “fires the firewall.” You will not know which layer changed the headers. Pick one owner per job.",
          "A page builder plus a second builder “for landing pages” is how content gets trapped. [[/web/themes/|Themes]] covered that trap. Plugins repeat it."
        ]
      },
      {
        heading: "How do you remove one safely?",
        paragraphs: [
          "On staging, or with a backup you trust. Deactivate, look at the front end and one article, then delete. Some plugins leave tables and shortcodes behind. Read the page after deletion instead of trusting the plugin’s goodbye message.",
          "If the plugin existed to fake reviews, fake counters, or hide affiliate links, deleting it is the SEO task. [[/blogging/affiliate-marketing/|Affiliate pages]] do not need a cloak."
        ]
      }
    ],
    table: {
      heading: "A small plugin list",
      headers: ["Job", "One plugin or the host", "Do not add"],
      rows: [
        ["Backup", "A backup you have restored", "A second backup “just in case” that you never test"],
        ["Cache", "Host cache or one plugin", "A cache plus an optimizer plus a CDN plugin all minifying"],
        ["SEO tags", "One SEO plugin", "A schema plugin that duplicates it"],
        ["Forms", "One form that reaches a real inbox", "A popup suite on day one"]
      ]
    },
    faqs: [
      { q: "Are more plugins bad for SEO?", a: "Unused and conflicting plugins are bad for the site, which becomes an SEO problem when pages break or slow down. A few maintained plugins are normal." },
      { q: "Should I use a plugin to add FAQ schema everywhere?", a: "No. Markup should match visible text on pages that are actually questions. A sitewide FAQ injector is how you publish structured data you cannot defend." },
      { q: "Where do I get plugins?", a: "WordPress.org or the vendor you are paying. A cracked pro plugin is not a discount. It is someone else’s code running on your site." }
    ],
    sources: [
      { title: "WordPress plugin directory", url: "https://wordpress.org/plugins/" },
      { title: "Hardening WordPress", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" }
    ]
  },
  "web/hosting": {
    h1: "How Do You Choose Web Hosting?",
    metaTitle: "How to Choose Web Hosting",
    metaDescription: "Choose the hosting type before the brand: shared, managed WordPress, VPS, or cloud. Match it to who applies updates and how much traffic you have.",
    answer: "Choose hosting by who will apply updates and how much traffic you really have. Shared hosting fits a new blog. Managed WordPress costs more and takes the stack off your list. A VPS or cloud server fits people who can administer one. A star rating does not make the choice.",
    sections: [
      {
        heading: "What are you buying?",
        paragraphs: [
          "You are buying a place for the files to live and an answer when a browser asks for them. Support, backups, and who patches the server are the product. A “free domain” and a large discount are the advertisement.",
          "[[/articles/choose-web-hosting.html|How to choose web hosting]] is the short version. [[/web/hosting-comparisons/|Hosting comparisons]] separate the types. This page is the decision I want made before a brand roundup."
        ]
      },
      {
        heading: "How do brand roundups mislead?",
        paragraphs: [
          "They are often affiliate articles. The winner is the program that pays. Prices change, and the table is stale the week after publish. Use a roundup to see a current price, then check it on the host’s own site. [[/web/hosting-reviews/|Hosting reviews]] says what I would need before I ranked a brand.",
          "I do not publish a best-host badge. [[/blogging/affiliate-marketing/|Affiliate marketing]] explains why."
        ]
      },
      {
        heading: "What should be true on the first night?",
        paragraphs: [
          "You can point the domain at the host, get HTTPS, and roll back. You know whether backups are included. You are not on a plan that suspends you for the traffic a single modest site might have, if the host’s terms say that.",
          "[[/web/wordpress/|WordPress]] comes after this choice if WordPress is the software. [[/resources/website-launch-checklist/|The launch checklist]] assumes the host already answers."
        ]
      }
    ],
    table: {
      heading: "Pick the type, then the brand",
      headers: ["Type", "Fits", "Walk away if"],
      rows: [
        ["Shared", "A new brochure or blog", "You need to install your own services and they forbid it"],
        ["Managed WordPress", "You want updates handled and will pay", "You need unusual server software"],
        ["VPS", "You can patch a server", "You wanted someone else to do it"],
        ["Cloud", "Load varies and someone owns the bill", "You wanted a fixed simple price and no configuration"]
      ]
    },
    faqs: [
      { q: "Is cheap hosting bad for SEO?", a: "A host that is down, or that blocks HTTPS, is bad for the site. A modest shared plan that stays up is fine for a new blog. Price is not a ranking factor. Uptime and a clean URL are the practical issues." },
      { q: "Do I need a CDN on day one?", a: "Not for a small site aimed at one region. A CDN helps when distance and assets are the problem. It does not fix a heavy theme. [[/web/performance/|Speed]] is that diagnosis." },
      { q: "Can I move later?", a: "Yes, if you own the domain and the files. That is the exit test. A host that makes export hard is a bad host even when the first year is cheap." }
    ],
    sources: [
      { title: "WordPress hosting handbook", url: "https://developer.wordpress.org/advanced-administration/before-install/howto-install/" },
      { title: "Why HTTPS matters — web.dev", url: "https://web.dev/articles/why-https-matters" }
    ]
  },
  "web/hosting-reviews": {
    h1: "What Would a Fair Hosting Review Need?",
    metaTitle: "Hosting Reviews",
    metaDescription: "A fair hosting review names the plan, the date, the price you paid, what broke, and whether a commission exists. A star score without that is an ad.",
    answer: "A fair hosting review names the plan, the date, the price paid, what you asked support, and whether the link earns a commission. This site does not publish star scores for hosts, because I will not invent a test I did not run. This page is the standard a review would have to meet.",
    sections: [
      {
        heading: "Why are hosting reviews so alike?",
        paragraphs: [
          "The same affiliate programs supply the same talking points: speed, support, and a discount code. The pages rank because people search for brand names. The similarity is the business model, not proof that the hosts are the same.",
          "[[/web/hosting/|Choosing hosting]] and [[/web/hosting-comparisons/|comparisons]] stay at the level of types, which I can explain without pretending I timed every company this week."
        ]
      },
      {
        heading: "What would I need before I ranked a brand?",
        paragraphs: [
          "A named plan, a dated invoice, a restore I performed, a support reply I actually received, and a sentence about who should not buy it. A speed chart from the vendor’s landing page is not a test. A score out of ten with no method is not a review.",
          "Until those notes exist, the honest page is this one. Publishing a fake ranking would contradict [[/blogging/affiliate-marketing/|the affiliate rule]] and the editorial promise of the site."
        ]
      },
      {
        heading: "How should you read someone else’s review?",
        paragraphs: [
          "Find the disclosure and the date. If the winner’s link is an affiliate link and the criteria are missing, treat it as an ad with headings. Check the current price on the host. Ignore a coupon that the review cannot show on the host’s own page today.",
          "Then return to the type decision. A managed host you do not need is not a bargain because a review gave it 4.9 stars."
        ]
      }
    ],
    table: {
      heading: "A review that could be published here",
      headers: ["Required", "Missing means"],
      rows: [
        ["Plan name and date", "The price may be fiction"],
        ["What you tested", "The stars are a mood"],
        ["Who should skip it", "The page is a brochure"],
        ["Commission, if any, next to the link", "The reader cannot weigh the advice"]
      ]
    },
    faqs: [
      { q: "Will you review a host if I ask?", a: "Only after a real test that meets the table above. A request to “rank us first” is not a review." },
      { q: "Are uptime percentages in reviews reliable?", a: "Only when the reviewer shows the monitor and the dates. A logo that says 99.99% is the company’s claim, not a measurement." },
      { q: "Where should I compare types instead?", a: "[[/web/hosting-comparisons/|Hosting comparisons]], then [[/web/vps/|VPS]] or [[/web/cloud/|cloud]] if those types are actually in the running." }
    ],
    sources: [
      { title: "FTC endorsement guides", url: "https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" },
      { title: "WordPress.org", url: "https://wordpress.org/" }
    ]
  },
  "web/hosting-comparisons": {
    h1: "How Do Hosting Types Differ?",
    metaTitle: "Hosting Comparisons",
    metaDescription: "Shared, managed WordPress, VPS, and cloud hosting differ by who patches the server and how the bill behaves. Compare types before you compare brand logos.",
    answer: "Shared, managed WordPress, VPS, and cloud hosting differ in who patches the machine and how the bill behaves when traffic moves. Compare those jobs before you compare logos. A feature grid copied from four pricing pages is not a comparison.",
    sections: [
      {
        heading: "What question does each type answer?",
        paragraphs: [
          "Shared hosting answers “I need a site online and I will not administer Linux.” Managed WordPress answers “I want WordPress updates and a support team that expects WordPress.” A VPS answers “I want a server and I will be the administrator.” Cloud answers “the load changes and I accept a bill that can change with it.”",
          "[[/articles/choose-web-hosting.html|How to choose web hosting]] walks the same fork. [[/web/vps/|VPS]] and [[/web/cloud/|cloud]] are here so people do not buy them as a status symbol."
        ]
      },
      {
        heading: "What do feature tables hide?",
        paragraphs: [
          "“Unlimited” storage and sites are marketing until the acceptable-use policy says otherwise. “Free SSL” is normal now, not a gift. “SEO hosting” is not a product Google recognizes. I cross those rows out before I read the price.",
          "The row that matters is backups and who restores them. A cheap plan with no restore is expensive the day a plugin breaks the site. [[/web/security/|Security]] starts at that restore."
        ]
      },
      {
        heading: "How should a small site decide?",
        paragraphs: [
          "If you are publishing the first blog, start shared or managed, based on whether you want to handle updates. Move when you have a measured reason: the host is throttling you, or you need software they will not allow. Moving because a comparison table made VPS look professional is how people get a server they cannot patch.",
          "[[/web/hosting-reviews/|Reviews]] stay unpublished until a real test exists. This page can still help, because types do not require a star."
        ]
      }
    ],
    table: {
      heading: "The difference that changes your week",
      headers: ["Type", "You patch", "The bill", "Typical mistake"],
      rows: [
        ["Shared", "The host patches the server", "Fixed, with limits in the policy", "Expecting root access"],
        ["Managed WordPress", "The host patches WordPress’s stack", "Higher fixed price", "Installing odd server software"],
        ["VPS", "You patch", "Fixed for the size you chose", "Ignoring updates"],
        ["Cloud", "You or a partner patches", "Moves with use", "No one watching the invoice"]
      ]
    },
    faqs: [
      { q: "Which type is fastest?", a: "A quiet shared server can beat a neglected VPS. Speed is the theme, the images, and the cache as much as the logo. [[/web/performance/|Website speed]] is the test after you have a host." },
      { q: "Is managed hosting worth the money?", a: "When your time is worth more than the price difference and you want WordPress-specific support. It is not worth it when you needed a cheap place for a five-page brochure." },
      { q: "Can I compare brands on this page?", a: "Not with scores. Check today’s price on the vendor’s site after you know the type. A brand grid here would go stale and would pretend to be a test." }
    ],
    sources: [
      { title: "WordPress requirements", url: "https://wordpress.org/about/requirements/" },
      { title: "Why HTTPS matters — web.dev", url: "https://web.dev/articles/why-https-matters" }
    ]
  },
  "web/vps": {
    h1: "When Do You Need a VPS?",
    metaTitle: "VPS Hosting",
    metaDescription: "A VPS is a virtual server you administer. Choose it when shared hosting blocks the software you need and you will apply security updates yourself.",
    answer: "A VPS is a virtual private server: a slice of a machine with its own operating system, which you administer. Choose it when shared hosting will not run the software you need and you will apply updates yourself. Do not choose it because a pricing page called it the professional option.",
    sections: [
      {
        heading: "What work arrives with the server?",
        paragraphs: [
          "You own the firewall, the updates, the users, and the restore. A control panel can hide some of it. It does not remove the duty. If that sentence is unpleasant, you want [[/web/hosting/|shared or managed hosting]], not a VPS.",
          "[[/web/hosting-comparisons/|The type comparison]] puts VPS next to cloud on purpose. A VPS is usually a fixed size. Cloud is usually a bill that moves. Both can be left unpatched."
        ]
      },
      {
        heading: "Which reasons are real?",
        paragraphs: [
          "Real: you need a process the shared host forbids, you have outgrown a resource limit you measured, or you are isolating a tool from the public site. Not real: a blog with a few hundred visits that you hope will look larger on a VPS.",
          "WordPress on a VPS still needs the [[/web/wordpress/|same setup discipline]], plus the server. You did not escape plugins, backups, or HTTPS. You added SSH."
        ]
      },
      {
        heading: "How do people get this wrong?",
        paragraphs: [
          "They buy the server, install a one-click WordPress, and never update the OS. The site is “fast” until it is compromised. [[/web/security/|Security]] on a VPS is mostly the updates you did not automate and the ports you left open.",
          "If you want the isolation without the nights, pay a managed host or a person. Pretending you will learn Linux “later” is how the later becomes an incident."
        ]
      }
    ],
    table: {
      heading: "A VPS is the right bill when",
      headers: ["Situation", "VPS", "Something else"],
      rows: [
        ["First brochure site", "No", "Shared"],
        ["You forbid yourself from opening a terminal", "No", "Managed WordPress"],
        ["A measured limit on shared hosting", "Yes, if you will patch", "Managed, if you will not"],
        ["You need a custom service beside the site", "Often yes", "Cloud if the load swings and you can watch cost"]
      ]
    },
    faqs: [
      { q: "Is a VPS better for SEO?", a: "Only if the previous host was failing the site. Google does not rank “VPS” as a word in your footer. Uptime, HTTPS, and a fast enough page are the practical pieces." },
      { q: "Unmanaged or managed VPS?", a: "Unmanaged means you are the administrator. Managed means someone else patches, for a higher price. Read which layers they manage before you assume WordPress is included." },
      { q: "Can I move a VPS site back to shared hosting?", a: "Yes, if the site is ordinary WordPress and you have the files and the database. The exit test matters here as much as on day one." }
    ],
    sources: [
      { title: "WordPress requirements", url: "https://wordpress.org/about/requirements/" },
      { title: "Hardening WordPress", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" }
    ]
  },
  "web/cloud": {
    h1: "When Does Cloud Hosting Make Sense?",
    metaTitle: "Cloud Hosting",
    metaDescription: "Cloud hosting fits variable load when someone understands the bill. A new blog does not need it. Watch configuration and cost before you chase the word cloud.",
    answer: "Cloud hosting fits when load changes and someone on the project understands the configuration and the bill. A new blog does not need it. The word cloud is not a quality grade. It is a way of buying compute that can scale, and that can also surprise you on the invoice.",
    sections: [
      {
        heading: "How is this different from a VPS?",
        paragraphs: [
          "A VPS is often a fixed slice at a fixed price. Cloud platforms meter CPU, bandwidth, storage, and extras, and the price moves when use moves. Both still need an administrator. [[/web/vps/|VPS hosting]] is the fixed-slice cousin. [[/web/hosting-comparisons/|Comparisons]] hold the whole set.",
          "Managed cloud WordPress products hide the meters behind a higher plan. Read whether you are buying that product or a raw account. The raw account is a toolkit, not a website."
        ]
      },
      {
        heading: "Who should not start here?",
        paragraphs: [
          "Anyone publishing a first site, unless a developer is already on the account. The failure mode is an idle server that still costs money, or a public storage bucket you did not mean to make public. Those are configuration errors, and search will not rescue them.",
          "Start on [[/web/hosting/|simpler hosting]]. Move when you can point at a graph: traffic, a job queue, or a regional audience you measured."
        ]
      },
      {
        heading: "What has to be owned?",
        paragraphs: [
          "A person who can read the invoice and turn a service off. Backups that are not the same disk as the site. HTTPS on the hostname people actually use. A staging copy so a deploy is not the production experiment.",
          "[[/web/performance/|Speed]] and [[/web/security/|security]] do not come bundled with the logo of a cloud vendor. You still configure cache, updates, and who has the keys."
        ]
      }
    ],
    table: {
      heading: "Cloud is a tool, not a badge",
      headers: ["You have", "Cloud fits", "Stay simpler"],
      rows: [
        ["A blog and a newsletter", "No", "Shared or managed"],
        ["Spikes you have measured", "Yes, with a cost alarm", "If nobody will watch the bill"],
        ["A developer on the project", "Yes", "If the plan was “I’ll learn it from a video”"],
        ["A static site like this one", "A simple host or a static platform", "A cluster of servers for ten HTML files"]
      ]
    },
    faqs: [
      { q: "Is cloud hosting faster?", a: "It can be, when the region and the cache are set up for your readers. An uncached app in a distant region is slower than a boring local shared host. Measure after, do not assume." },
      { q: "Will Google prefer a cloud host?", a: "No. Google fetches the URL. It does not award a ranking for the vendor in your DNS." },
      { q: "What should I monitor?", a: "The invoice, error logs, certificate expiry, and whether backups restore. A status page from the vendor is not a backup of your site." }
    ],
    sources: [
      { title: "Why HTTPS matters — web.dev", url: "https://web.dev/articles/why-https-matters" },
      { title: "WordPress requirements", url: "https://wordpress.org/about/requirements/" }
    ]
  },
  "web/performance": {
    h1: "How Do You Make a Site Faster?",
    metaTitle: "Website Speed",
    metaDescription: "Make a site faster by shrinking images, removing unused scripts, and caching HTML. Treat a lab score as a clue, not a trophy or a ranking promise.",
    answer: "Make a page faster by sending less: smaller images, fewer unused scripts, and a cache so the server is not rebuilding HTML for every visit. A lab score is a clue. Chasing a perfect number while the page is still blocked by noindex, or still loading a slider, is the wrong order.",
    sections: [
      {
        heading: "What should you measure?",
        paragraphs: [
          "A field report if you have traffic, and a lab test if you do not. PageSpeed Insights shows both when data exists. I look for the thing a person feels: the main text arrives late, or a layout jumps. I do not screenshot a 98 and call the SEO done.",
          "[[/seo/technical-seo/|Technical SEO]] still comes first if the URL is not indexable. Speed is a quality pass on a page that can already be fetched."
        ]
      },
      {
        heading: "What usually fixes a WordPress site?",
        paragraphs: [
          "Images that were uploaded at camera size. A theme that loads every demo font. Two optimization plugins fighting. A chat widget and a heatmap on pages that do not need them. Fix those before you buy a new host.",
          "[[/web/themes/|Themes]] and [[/web/plugins/|plugins]] are the usual source. [[/web/hosting/|Hosting]] is the suspect only after the page itself is lean and still slow from another continent."
        ]
      },
      {
        heading: "How does speed relate to rankings?",
        paragraphs: [
          "Google documents page experience, including Core Web Vitals, as part of understanding a page. It is not a lever that outranks a more useful page on a slow-but-honest site, and it is not a prize for a perfect lab score on an empty template.",
          "Do the work because the reader waits. Report the before and after on the URLs you changed. [[/seo/reporting/|SEO reporting]] should not claim the score change was the traffic change unless the queries say so."
        ]
      }
    ],
    table: {
      heading: "Fix weight before you fix the host",
      headers: ["Symptom", "Likely cause", "First fix"],
      rows: [
        ["Text appears late", "Render-blocking scripts or a heavy builder", "Remove what the page does not use"],
        ["Images dominate the bytes", "Original photos in the content", "Resize and compress before upload"],
        ["Every page is slow, HTML included", "No cache", "Host cache or one cache plugin"],
        ["Only distant users are slow", "Distance", "A CDN after the page is lean"]
      ]
    },
    faqs: [
      { q: "What score should I aim for?", a: "A page that loads the answer quickly on a phone. Use the lab number to find the cause. Do not block a launch on a perfect score." },
      { q: "Do I need a caching plugin?", a: "If the host does not cache. If the host does, a second cache is a conflict. One owner, as [[/web/plugins/|the plugin page]] says." },
      { q: "Will AMP make it fast?", a: "AMP is not the default answer. A simpler template usually is. I would not adopt a second page version only for a format." }
    ],
    sources: [
      { title: "PageSpeed Insights", url: "https://pagespeed.web.dev/" },
      { title: "Core Web Vitals — web.dev", url: "https://web.dev/articles/vitals" }
    ]
  },
  "web/security": {
    h1: "How Do You Keep a Small Site Secure?",
    metaTitle: "Website Security",
    metaDescription: "Security for a small site is updates, few admin users, HTTPS, and a backup you have restored. A badge plugin is not a security program.",
    answer: "Security for a small site is updates, as few admin users as possible, HTTPS, and a backup you have restored once. A plugin that displays a lock icon is not a program. If you cannot roll back, you do not have a backup. You have a hope.",
    sections: [
      {
        heading: "What is the minimum that changes the risk?",
        paragraphs: [
          "Update WordPress, the theme, and the plugins you kept. Remove the ones you did not. Use a unique password and the fewest administrator accounts. Do not use “admin” as the name. HTTPS everywhere, which you need for trust and for a clean URL anyway.",
          "[[/web/wordpress/|WordPress]] and [[/web/plugins/|plugins]] are where the extra risk usually enters. [[/web/vps/|A VPS]] adds the operating system to that list."
        ]
      },
      {
        heading: "How do you know the backup works?",
        paragraphs: [
          "Restore it to a staging URL or a local copy and click the site. A backup that has never been restored is a file you hope is complete. Do this once before you need it, not during the incident.",
          "[[/resources/website-launch-checklist/|The launch checklist]] includes a rollback. Security is the reason that line is there."
        ]
      },
      {
        heading: "What should you skip?",
        paragraphs: [
          "Skip a stack of security plugins that overlap. Skip a cracked theme. Skip hiding the WordPress login URL as your only defense. Obscurity is not an update.",
          "If the site is compromised, take it offline or replace it from the clean backup, then change passwords and keys. A “malware cleanup” promise from a random ad is not the first call. The host’s abuse process and a clean restore are."
        ]
      }
    ],
    table: {
      heading: "A small-site security pass",
      headers: ["Control", "Done when", "Theater"],
      rows: [
        ["Updates", "Core, theme, and plugins are current", "A badge that says protected"],
        ["Accounts", "Few admins, unique passwords", "A renamed login as the only control"],
        ["Backup", "You restored it once", "A plugin that says backup successful, untested"],
        ["HTTPS", "The canonical host redirects to it", "A mixed-content page with a lock in the marketing"]
      ]
    },
    faqs: [
      { q: "Does security affect SEO?", a: "A hacked site that gets injected with spam pages can be demoted or warned on. HTTPS is part of a trustworthy URL. A security plugin’s score is not a ranking factor." },
      { q: "Do I need a firewall service?", a: "A host that already filters abusive traffic may be enough. Add a service when you are being attacked and the host is not coping. Do not start with three firewalls." },
      { q: "How often should I update?", a: "When updates are released, after you know the backup restores. Security releases are not a quarterly chore." }
    ],
    sources: [
      { title: "Hardening WordPress", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" },
      { title: "Why HTTPS matters — web.dev", url: "https://web.dev/articles/why-https-matters" }
    ]
  },
  "web/development": {
    h1: "When Should You Custom-Build a Site?",
    metaTitle: "Website Development",
    metaDescription: "Custom development fits when a template cannot do the job and someone will maintain the code. A content site usually needs an editor, not a bespoke framework.",
    answer: "Custom development fits when a template cannot do a real job and someone will maintain the code after launch. A content site usually needs an editor, a fast template, and a backup. It does not need a bespoke framework to publish articles.",
    sections: [
      {
        heading: "What is a real reason to write code?",
        paragraphs: [
          "A workflow the CMS cannot model: a calculator with rules you own, a membership gate tied to a system you already run, or a publishing pipeline like this site’s static build. “We want it to look unique” is usually a theme decision, not a reason to abandon the editor.",
          "[[/web/wordpress/|WordPress]] covers the editor path. This page is the fork away from it. [[/web/themes/|Themes]] are the middle, when design matters and code should stay small."
        ]
      },
      {
        heading: "What costs show up after launch?",
        paragraphs: [
          "Someone has to update dependencies, watch errors, and keep HTTPS and backups. A custom site without that person becomes a frozen site, then a risky one. Budget the maintenance in the same sentence as the build.",
          "[[/web/security/|Security]] and [[/web/performance/|performance]] do not end when the invoice for the build is paid. [[/seo/technical-seo/|Technical SEO]] has to be designed in: one canonical host, indexable URLs, and no accidental noindex on production."
        ]
      },
      {
        heading: "How do you avoid a rebuild that hurts search?",
        paragraphs: [
          "Map every URL that already has impressions or links to its new address before you launch. Redirect once. Do not redesign and hope the homepage absorbs the old articles. [[/resources/website-launch-checklist/|The launch checklist]] is that map.",
          "Keep the words. A redesign that throws away the only pages that answered queries is a traffic cut you chose. [[/seo/audits/|An audit]] before and after the launch is cheaper than a month of guessing."
        ]
      }
    ],
    table: {
      heading: "Build, or configure",
      headers: ["Need", "Configure", "Build"],
      rows: [
        ["Articles and a contact form", "WordPress or a static generator", "A custom app"],
        ["A design that matches a brand", "A maintained theme", "Code, if the theme cannot"],
        ["A product with accounts and rules", "Often a build, or a real product platform", "Not a pile of plugins pretending"],
        ["Someone to maintain it", "Required either way", "More so if you own the framework"]
      ]
    },
    faqs: [
      { q: "Is custom code better for SEO?", a: "Only when it makes URLs, speed, and content cleaner than the template would. Custom code can also hide the text from a crawler. Clean HTML matters more than originality of the stack." },
      { q: "Should a blog be a web app?", a: "No. A blog is pages. An app framework that needs a deploy to fix a typo is a tax on publishing. This site uses a build step because the content is code, and that tradeoff is deliberate." },
      { q: "What do I hand a developer?", a: "The URL map, the pages that must stay, and the queries they earn. A mood board without the map is how launches lose search." }
    ],
    sources: [
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { title: "Site moves — Google Search Central", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" }
    ]
  }
};
