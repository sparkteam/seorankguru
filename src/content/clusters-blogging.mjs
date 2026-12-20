export const bloggingClusters = {
  "blogging/start-a-blog": {
    h1: "How Do You Start a Blog?",
    metaTitle: "How to Start a Blog",
    metaDescription: "Starting a blog is a short list of decisions: who it helps, what it will not cover, a platform you can leave, and a first set of pages that answer different questions.",
    answer: "Starting a blog means deciding who it helps, what it will not cover, and which platform you can leave later. Then you publish a small set of pages that answer different questions and connect them with links. A theme, a logo, and an income plan are not the start.",
    sections: [
      {
        heading: "Which decisions are worth a day, and which are not?",
        paragraphs: [
          "Worth a day: the reader, the subject you can explain for a year, and whether you want files you control. Not worth a day: the perfect name, a custom color system, or a 40-post calendar you have not researched. Hosting companies spend their start-a-blog guides on the plan they sell. I spend this one on the decisions they rush.",
          "[[/articles/start-a-blog.html|How to start a blog]] is the setup sequence. [[/blogging/niche-research/|Niche research]] is the subject decision if you are stuck there. [[/web/wordpress/|WordPress]] is the usual platform when you want to own the files."
        ]
      },
      {
        heading: "What should exist before you call it launched?",
        paragraphs: [
          "A homepage that says who the site is for, an about page with a real person, a contact path, and a handful of articles that do not share one intent. HTTPS, a backup, and Search Console. That is a launch. A countdown timer is not.",
          "[[/resources/website-launch-checklist/|The launch checklist]] is the practical pass. [[/blogging/content-strategy/|Content strategy]] decides which four articles, so you do not publish four versions of the same post."
        ],
        bullets: [
          "Write the sentence the site refuses to cover.",
          "Publish on a host you can export from.",
          "Link each first article to one sibling.",
          "Look at index coverage before you look at a follower count."
        ]
      },
      {
        heading: "When is monetization allowed into the plan?",
        paragraphs: [
          "After a stranger can finish a job on the site. Affiliate offers and ads before that are how new blogs become thin. [[/blogging/monetization/|Monetization]] and [[/blogging/affiliate-marketing/|affiliate marketing]] are later pages on purpose.",
          "I will not put an income screenshot on this page. I do not have one that belongs to you, and borrowing someone else’s is how start-a-blog articles mislead people."
        ]
      }
    ],
    table: {
      heading: "Launch checklist that is not a shopping list",
      headers: ["Have", "Skip for now"],
      rows: [
        ["A reader and a subject", "A 30-day content calendar of guesses"],
        ["HTTPS and a backup", "A custom illustration set"],
        ["Four articles with different jobs", "Forty thin posts"],
        ["Search Console", "A rank tracker subscription"]
      ]
    },
    faqs: [
      { q: "WordPress or a hosted builder?", a: "WordPress.org on a host you can leave is the default when the site might grow. A builder is reasonable if you will not maintain updates and you accept the exit limits. [[/web/|WordPress and hosting]] compares the types." },
      { q: "How many posts before I am a real blog?", a: "When the pages help and the site is indexed. A post count is not the definition. Four useful URLs beat forty stubs." },
      { q: "Do I need a niche on day one?", a: "You need a subject you can be specific about. A tiny label with no questions is not better than a clear reader. The niche page is the test, not a prison." }
    ],
    sources: [
      { title: "WordPress.org", url: "https://wordpress.org/" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },
  "blogging/tips": {
    h1: "Which Blogging Habits Actually Help?",
    metaTitle: "Blogging Tips",
    metaDescription: "The blogging habits that matter are updates, internal links, and fewer orphan posts. A daily streak and a viral hook are optional.",
    answer: "The blogging habits that compound are dull: update the page when the fact changes, link it to the page a reader needs next, and do not leave it as an orphan. A daily streak and a hook written for shares are optional. They are not the work.",
    sections: [
      {
        heading: "What should a publishing week contain?",
        paragraphs: [
          "One of three moves: a new URL for a new intent, a real update to a page people already find, or an internal link you noticed was missing. Doing all three every day is how quality drops. Doing none of them while you redesign the homepage is how a blog stalls.",
          "[[/blogging/content-strategy/|Content strategy]] chooses the move. [[/blogging/content-writing/|Content writing]] is how the draft gets finished. This page is the habit that keeps either of those from becoming a binge."
        ]
      },
      {
        heading: "Which popular tips should you retire?",
        paragraphs: [
          "Retire “post every day or the algorithm forgets you.” Search is not a feed. Retire “write 2,000 words so it looks authoritative.” Length without a job is padding. Retire “put the keyword in every heading.” That tip produces pages that sound like the same tool graded them.",
          "Keep the tips that survive a reread next year: a clear opening, a date you mean, and a link to the [[/seo/|SEO pillar]] or the cluster page when the reader’s next question is SEO rather than blogging."
        ]
      },
      {
        heading: "How do you use other people’s blogs without copying them?",
        paragraphs: [
          "Read them for the question they answered and the question they skipped. The skipped question is your page, if you can answer it from a source or from practice. Rewriting their headings in your voice is not research.",
          "[[/articles/best-seo-blogs.html|SEO publications worth reading]] lists primary sources on purpose. A ranked list of “top blogs” usually exists to capture an affiliate click. I would rather you subscribe to the documentation."
        ]
      }
    ],
    table: {
      heading: "A week that moves the site",
      headers: ["If you only have", "Do this", "Leave this"],
      rows: [
        ["Two hours", "Update one dated claim and its date", "A new color on the logo"],
        ["A morning", "Draft one URL for one intent", "Ten social variations of an old post"],
        ["An afternoon", "Add the missing internal links", "A plugin that “automates SEO”"]
      ]
    },
    faqs: [
      { q: "How often should I blog?", a: "As often as you can edit. A weekly page you stand behind beats a daily unedited draft. Frequency is not a ranking input you can bank." },
      { q: "Should I write listicles?", a: "When the query is a list and each item has a reason. A listicle that exists because lists get clicks, with nothing you would actually recommend, is a thin page." },
      { q: "Do comments help SEO?", a: "Real discussion can help readers. A comment plugin full of spam helps nobody. Moderate it or do not offer it." }
    ],
    sources: [
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },
  "blogging/content-writing": {
    h1: "How Do You Write a Page People Finish?",
    metaTitle: "Content Writing",
    metaDescription: "Write the answer first, then the evidence, then the next step. Cut the introduction that only announces the topic. One page, one job.",
    answer: "Write the answer in the first paragraph, the evidence under headings that are questions, and one next step at the end. Cut any introduction that only announces that you will explain the topic. A page people finish is a page that started with the point.",
    sections: [
      {
        heading: "What is the draft’s job before style?",
        paragraphs: [
          "Name the job in the brief: define, compare, or walk through a task. If the brief says “cover the topic,” the draft will wander. [[/resources/content-brief-template/|The content brief]] exists so the writer, or the assistant, does not invent a second job halfway down.",
          "[[/seo/on-page-seo/|On-page SEO]] is the same rule from the search side. This page is the sentence-level version: short enough to quote, specific enough to use."
        ]
      },
      {
        heading: "How do you add value without inventing a study?",
        paragraphs: [
          "Value is a decision the reader can apply: what to do first, what to ignore, and the case where the advice fails. You do not need a fake survey. You need a point of view you can defend and a source when the fact is not yours.",
          "I would rather cite Google’s documentation than cite a blog that cited a blog. If you have done the task, say what broke. That sentence is the part nobody can copy by rephrasing the top ten results."
        ],
        bullets: [
          "One idea per paragraph.",
          "A table when you are choosing, not when you are decorating.",
          "An example with names of pages on your own site.",
          "A last pass that deletes the sentence you wrote to sound experienced."
        ]
      },
      {
        heading: "Where does an AI draft fit?",
        paragraphs: [
          "After the brief, before the edit. The model is fast at a bland middle. [[/ai-search/ai-content/|Editing AI content]] is mandatory if you use one. Publishing the bland middle is how a blog becomes a copy of everyone else’s assistant.",
          "Read the page aloud once. If you would not say a sentence to a client, it does not belong on the site."
        ]
      }
    ],
    table: {
      heading: "A page that can be finished",
      headers: ["Section", "Its job", "Cut it when"],
      rows: [
        ["Opening", "Answer the H1", "It only says the topic matters"],
        ["Middle", "Evidence, steps, or a table", "It repeats the opening in new words"],
        ["Limits", "Where the advice fails", "You are afraid a caveat hurts the pitch"],
        ["Close", "One next URL", "It is a summary of what you just said"]
      ]
    },
    faqs: [
      { q: "What reading level should I aim for?", a: "Plain English. Technical terms are fine when you define them once. A simple sentence is not a dumb sentence." },
      { q: "How many headings are too many?", a: "When a heading has one sentence under it that could have stayed in the previous section. Headings are for real breaks, not for a tool’s outline score." },
      { q: "Should I write in the first person?", a: "When you are describing a practice you use. Do not invent a story so the page sounds personal. The [[/author/musfiqur-rahman-shohel/|author page]] is where the biography lives." }
    ],
    sources: [
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },
  "blogging/content-strategy": {
    h1: "How Do You Plan What to Publish?",
    metaTitle: "Content Strategy",
    metaDescription: "A content strategy is a set of URLs, each with one intent, linked from a pillar. It is not a calendar of topics a keyword tool happened to list.",
    answer: "A content strategy is a set of URLs you intend to own, each with one intent, linked from a broader page. It is not a calendar, and it is not a keyword export pasted into a spreadsheet and called a plan. The plan names the page, the question, and the page that should link to it.",
    sections: [
      {
        heading: "How do you build the set?",
        paragraphs: [
          "Start from the pillar. For this site the pillars are SEO, AI search, blogging, WordPress, and digital marketing. Under each, list the decisions a reader has to make. Each decision is a candidate URL. If two decisions share an opening paragraph, merge them.",
          "[[/seo/keyword-research/|Keyword research]] supplies the language. It does not get to create a URL by itself. [[/blogging/|The blogging pillar]] is the parent of this page, and it should link here because “what do I publish” is a different question from “how do I start.”"
        ]
      },
      {
        heading: "What does a useful row in the plan contain?",
        paragraphs: [
          "The query in human words, the job (define, compare, or do), the URL, the parent pillar, and the source you will cite. A row without a parent is how orphan posts happen. A row without a source is how invented statistics happen.",
          "[[/resources/blogging-planner/|The blogging planner]] and [[/resources/content-brief-template/|the brief]] are the paperwork. I fill the parent and the source before I fill a publish date."
        ]
      },
      {
        heading: "How do you say no?",
        paragraphs: [
          "Say no to a topic you cannot explain better than a summary of the current results. Say no to a topic whose only purpose is a high volume number. Say no to a second post that targets a word-order variant of a page you already have.",
          "The strategy is the no. Without it, [[/blogging/tips/|blogging tips]] become “publish more,” and the site gets larger and less clear."
        ]
      }
    ],
    table: {
      heading: "A row that deserves a URL",
      headers: ["Column", "Example", "Reject the row if"],
      rows: [
        ["Question", "How do you audit a site?", "You cannot say the question without a keyword tool"],
        ["Job", "A procedure", "The job is “rank for SEO”"],
        ["Parent", "The SEO pillar", "There is no page that should link to it"],
        ["Source", "Search Console help", "The source is “everyone knows”"]
      ]
    },
    faqs: [
      { q: "Do I need a persona?", a: "You need a reader with a job to finish. A fictional biography with a stock photo does not choose the next URL. The job does." },
      { q: "How far ahead should I plan?", a: "A quarter of URLs you understand. A year of titles you have not researched is fiction. Leave room to update pages that already earn queries." },
      { q: "Should strategy include social posts?", a: "Social can distribute a URL. It is not a substitute for the URL. Plan the page first. [[/blogging/traffic/|Traffic]] covers the distribution after." }
    ],
    sources: [
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { title: "SEO Starter Guide — Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }
    ]
  },
  "blogging/monetization": {
    h1: "How Can a Blog Make Money Without Lying?",
    metaTitle: "Blog Monetization",
    metaDescription: "A blog can earn from affiliates, ads, products, or services after it is worth reading. Pick one offer you can explain, disclose it, and do not invent income.",
    answer: "A blog makes money when a reader can act on something you would recommend anyway: an affiliate offer you disclose, a product you made, a service you deliver, or ads once the pages deserve the visit. The order is the site first, the offer second. An income claim you did not earn is not a model.",
    sections: [
      {
        heading: "Which money fits which site?",
        paragraphs: [
          "A tutorial site can recommend a tool and disclose the commission. A local business blog should usually point at the service, not at a random affiliate. A site with no trust yet should not start with a display-ad network that pays pennies and punishes the reading.",
          "[[/blogging/affiliate-marketing/|Affiliate marketing]] is the disclosure rule in detail. [[/articles/start-a-blog.html|Starting the blog]] deliberately leaves money until the pages exist."
        ]
      },
      {
        heading: "What do monetization guides fabricate?",
        paragraphs: [
          "Screenshots of other people’s dashboards, “I made $10,000 in month three,” and a stack of programs the writer did not use. I will not repeat those numbers. If this site earns from a link later, the page with the link will say so beside the link.",
          "The useful question is whether the offer helps the reader who came for the article. If you have to change the article to justify the offer, the offer is wrong."
        ]
      },
      {
        heading: "How do you add an offer without wrecking the page?",
        paragraphs: [
          "One offer, after the reader has the answer. A disclosure in the same viewport as the link. No fake countdown, no invented scarcity, no star rating you did not calculate from real use. [[/marketing/conversion/|Conversion]] is the same ethic on a broader page.",
          "Track the click if you want. Do not report it as profit. [[/seo/reporting/|SEO reporting]] already refuses that mix."
        ]
      }
    ],
    table: {
      heading: "A sane order",
      headers: ["Stage", "You may", "You should not"],
      rows: [
        ["No indexed pages yet", "Write the pages", "Promise an income"],
        ["Pages that answer the query", "Recommend one thing you can defend", "Fill the sidebar with offers"],
        ["A disclosed affiliate link", "Say you may earn a commission", "Hide it in a redirect"],
        ["A product of your own", "Explain who it is not for", "Fake a crowd of buyers"]
      ]
    },
    faqs: [
      { q: "Are display ads worth it?", a: "Sometimes, after a site has steady reading and the ads do not shove the answer below the fold. They are a poor first business model for a new blog." },
      { q: "Can I sell a course later?", a: "Yes, when you can teach something the free page does not finish. A course that repeats the blog is a paywall on a summary." },
      { q: "What if I have no product?", a: "Then you do not monetize yet, or you recommend someone else’s product with a clear disclosure. Absence of a product is not a reason to invent one." }
    ],
    sources: [
      { title: "FTC endorsement guides", url: "https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" },
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  },
  "blogging/affiliate-marketing": {
    h1: "How Do You Recommend a Product Honestly?",
    metaTitle: "Affiliate Marketing",
    metaDescription: "Affiliate marketing means you may earn a commission if someone uses your link. Disclose it next to the link, and only recommend what you can explain.",
    answer: "Affiliate marketing means you may earn a commission if a reader uses your link. The recommendation still has to be one you can explain, and the disclosure has to sit where the link sits. A page written only to hold the link is an ad, and it should not pretend to be a guide.",
    sections: [
      {
        heading: "What has to be true before the link goes in?",
        paragraphs: [
          "You can say who the product is for and who should skip it. You know the current price can change, so you do not freeze a discount you did not verify today. You are willing to leave the link off if the product does not fit the paragraph.",
          "[[/blogging/monetization/|Monetization]] is the choice of model. This page is the behavior once affiliates are the model. The [[/affiliate-disclosure/|affiliate disclosure]] is the sitewide statement. The sentence next to the link still has to exist."
        ]
      },
      {
        heading: "How do comparison pages go wrong?",
        paragraphs: [
          "They rank brands the program pays for, hide the sorting, and invent star scores. I do not publish a “best hosting” winner on this site for that reason. [[/web/hosting-comparisons/|Hosting comparisons]] explain types. [[/web/hosting-reviews/|Reviews]] explain what a fair review would need before it could exist.",
          "If you compare products, say the criteria first, then the products, then who pays you. Reversing that order is how the page becomes a sales letter with headings."
        ]
      },
      {
        heading: "What does Google’s spam policy have to do with affiliates?",
        paragraphs: [
          "Thin affiliate pages that add no value beyond the links are the pattern to avoid. The way out is the same as every other page on this site: a decision, a limit, and language that is yours. The commission does not replace that.",
          "[[/seo/on-page-seo/|On-page SEO]] still applies. A keyword-stuffed “best X for Y” template is not saved by a disclosure."
        ]
      }
    ],
    table: {
      heading: "Beside every affiliate link",
      headers: ["Show", "Why", "Never"],
      rows: [
        ["That you may earn a commission", "The reader can weigh the advice", "A disclosure buried in the footer only"],
        ["Who it is not for", "The recommendation has a boundary", "“Everyone should buy this”"],
        ["What you actually know", "Experience or a documented spec", "A star rating you calculated from nothing"],
        ["A dated price, if you mention one", "Prices move", "A fake coupon"]
      ]
    },
    faqs: [
      { q: "Do I have to say “affiliate” in the sentence?", a: "Say it in words a reader understands: you may earn a commission if they use the link. A vague “we may earn” at the bottom of a long page is weaker than a line next to the button." },
      { q: "Can affiliate pages rank?", a: "Pages that help people choose can. Pages that exist to pass the click struggle, and they should. Add the criteria and the skip case, or do not publish." },
      { q: "Should every outbound link be an affiliate link?", a: "No. Cite documentation because it is the source, with no commission. Turning every citation into a monetized link makes the sources untrustworthy." }
    ],
    sources: [
      { title: "FTC endorsement guides", url: "https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking" },
      { title: "Spam policies for Google web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" }
    ]
  },
  "blogging/niche-research": {
    h1: "How Do You Choose a Blog Subject?",
    metaTitle: "Niche Research",
    metaDescription: "Choose a subject you can explain with specifics for a year. A tiny label with no questions, or a huge topic you only chose for a volume number, both fail.",
    answer: "Choose a subject you can keep explaining with specifics: a reader, a job they are trying to finish, and questions you can answer without inventing experience. A niche is that boundary. It is not a magic keyword with a high volume and no competition.",
    sections: [
      {
        heading: "What test should a subject pass?",
        paragraphs: [
          "You can list ten questions people actually ask, and at least half of them need a different page. You can name a source or a practice for each, not just a keyword tool. You can say what you will not cover so the site does not become “make money online.”",
          "[[/blogging/start-a-blog/|Starting a blog]] needs this decision early. [[/seo/keyword-research/|Keyword research]] checks the language after you have the subject, not before you have a point of view."
        ]
      },
      {
        heading: "How do volume-first niches fail?",
        paragraphs: [
          "They produce a site that summarizes insurance, credit cards, or VPNs because a spreadsheet said the money was there. If you cannot add a decision, you are the extra affiliate page the spam policies describe. The volume was real. Your page was not.",
          "A smaller subject you understand will support [[/blogging/content-strategy/|a real plan]]. A famous subject you do not understand will support a month of drafts you should not publish."
        ]
      },
      {
        heading: "How narrow is narrow enough?",
        paragraphs: [
          "Narrow enough that two articles do not open the same way. Wide enough that a person could need you more than once. “SEO for one plugin in one city” can be too tight if nobody asks. “Digital marketing” is too wide for a first site if every page stays generic.",
          "This site’s boundary is practical search, content, and sites, written without fake metrics. That is a niche even though the words are common. The specificity is in what we refuse. [[/blogging/|The blogging pillar]] states the same boundary for publishing."
        ]
      }
    ],
    table: {
      heading: "A subject worth a year",
      headers: ["Signal", "Keep going", "Stop"],
      rows: [
        ["Questions", "You can list ten from life or from Search Console", "You can only list tool keywords"],
        ["Specifics", "You know a failure case", "You would only rephrase the top results"],
        ["Boundary", "You can name what is out of scope", "Every lucrative topic is in scope"],
        ["Second page", "It would start differently from the first", "It is the first page with a synonym"]
      ]
    },
    faqs: [
      { q: "Should I pick a niche with low competition?", a: "Pick a subject you can be specific about. Low competition on a topic you cannot explain is an empty lot. High competition on a topic you understand still leaves room for a narrower decision." },
      { q: "Can I change niche later?", a: "You can narrow. A total swap leaves a site whose old URLs fight the new ones. Decide the boundary before you publish twenty mixed posts." },
      { q: "Is a personal story a niche?", a: "A story is a point of view. The niche is the job the reader is trying to do. A diary without that job is hard to search for, and that is fine if search is not the goal." }
    ],
    sources: [
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { title: "Spam policies for Google web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" }
    ]
  },
  "blogging/traffic": {
    h1: "How Does a Blog Get Traffic?",
    metaTitle: "Blog Traffic",
    metaDescription: "Blog traffic grows when the right pages are indexed and other places point to them. Social and newsletters can introduce a page. They do not replace it.",
    answer: "A blog gets traffic when pages that match real queries are indexed, and when other places point people at those pages. Search is the durable path. A newsletter, a social post, or a mention can start the visit. None of them replace a page that answers the question.",
    sections: [
      {
        heading: "What has to happen before you “drive traffic”?",
        paragraphs: [
          "The URL has to be the kind of page described in [[/seo/on-page-seo/|on-page SEO]], and it has to be fetchable, which is [[/seo/technical-seo/|technical SEO]]. A distribution plan for a page that is noindex, or that answers three questions badly, is a plan to disappoint the people who arrive.",
          "Look at queries and landing pages, not a single visits total. A spike from an unrelated audience is not the same thing as a page that keeps earning impressions."
        ]
      },
      {
        heading: "Which distribution is worth your afternoon?",
        paragraphs: [
          "Send the page to people who asked the question: an email list you earned, a relevant community where self-promotion is allowed, or a person who already writes about the topic. [[/seo/link-building/|Link building]] is the citation version. A blast of identical posts in ten Facebook groups is how you get ignored.",
          "[[/blogging/content-strategy/|Strategy]] decides whether you needed the page. Traffic work does not rescue a page that should not exist."
        ]
      },
      {
        heading: "How do you read the result without fooling yourself?",
        paragraphs: [
          "Search Console for queries. Analytics for what those visitors did. Keep them separate, as [[/seo/reporting/|SEO reporting]] insists. A social spike that produces no return visits taught you about the post, not about the library.",
          "Update the page that earns impressions and fails to earn the click or the next step. That is usually a title problem or a missing answer, which is writing, not a new traffic hack. [[/blogging/tips/|Blogging habits]] put updates on the weekly list for this reason."
        ]
      }
    ],
    table: {
      heading: "Where a visit can come from",
      headers: ["Source", "It gives you", "It does not give you"],
      rows: [
        ["Search", "Ongoing visits if the page stays useful", "A spike on the day you publish"],
        ["Email", "A visit from someone who opted in", "A list you scraped"],
        ["Social", "A chance to be introduced", "A durable ranking"],
        ["A citation", "A reference and sometimes a visit", "A ranking you can invoice"]
      ]
    },
    faqs: [
      { q: "How long until a new blog gets search traffic?", a: "After the pages are indexed and have had time to earn impressions. There is no honest number of days. A site with no Search Console data yet does not have a traffic problem. It has a measurement gap." },
      { q: "Should I use Pinterest or Quora?", a: "Only if you will be useful there and link to a page that finishes the job. A profile full of keyword links is a dump, not distribution." },
      { q: "Is more content the way to more traffic?", a: "More of the right pages, yes. More near-duplicates, no. [[/blogging/content-strategy/|The plan]] is how you tell them apart." }
    ],
    sources: [
      { title: "Google Search Console", url: "https://search.google.com/search-console" },
      { title: "Performance report — Search Console Help", url: "https://support.google.com/webmasters/answer/7576553" }
    ]
  }
};
