export const aiClusters = {
  "ai-search/ai-for-seo": {
    h1: "Where Does AI Help in SEO?",
    metaTitle: "AI for SEO",
    metaDescription: "Use an AI assistant to cluster notes, draft an outline, and explain a report. Do not let it invent rankings, prices, or what Google’s systems do.",
    answer: "AI helps an SEO workflow in the drafting and sorting steps: clustering notes, outlining a page, and explaining a Search Console export in plain language. It is a poor source of unpublished facts, current prices, and claims about how a ranking system works. Publish only what you can stand behind after editing.",
    sections: [
      {
        heading: "Which SEO tasks are safe to hand to an assistant?",
        paragraphs: [
          "Safe means the output is a draft you will check against a source you opened. Clustering related queries, turning a checklist into an outline, and rewriting a sentence you already believe are safe. Asking it for your competitor’s traffic or for “the latest algorithm update” is not, unless you then read the primary page.",
          "[[/articles/ai-tools-for-marketers.html|AI tools for marketers]] is the broader rule. This page is the SEO slice: the assistant sits beside Search Console, a crawl, and Google’s documentation. It does not replace them."
        ]
      },
      {
        heading: "What must a person still decide?",
        paragraphs: [
          "Which intent gets its own URL. Whether a claim is true. Whether a sentence is yours or a smooth summary of the current top ten. Those decisions are the job. An assistant that publishes straight to the CMS has skipped the job.",
          "[[/seo/keyword-research/|Keyword research]] and [[/seo/audits/|audits]] stay human at the moment you attach a finding to a URL. The model can sort the spreadsheet. You sign the task."
        ],
        bullets: [
          "Paste your own data in. Do not ask the model to remember your rankings.",
          "Require a source link for any claim that is not common knowledge.",
          "Read the draft against the query. Cut anything that answers a different question.",
          "Name the tool in your notes if that helps you. The byline on the page is still a person."
        ]
      },
      {
        heading: "How do you keep the page from sounding like every other AI draft?",
        paragraphs: [
          "Add the decision, the limit, and the example from your own site. Those three are hard for a model to invent honestly, which is why they are the value. A definition it could regenerate from the first page of results is commodity content, and Google’s generative-search guidance says that kind of summary is the weak kind.",
          "[[/ai-search/ai-content/|AI content]] is the editing pass. [[/ai-search/|The AEO and GEO pillar]] is the reason a polished summary still has to be indexed and specific."
        ]
      }
    ],
    table: {
      heading: "Hand it over, or keep it",
      headers: ["Task", "Assistant", "You"],
      rows: [
        ["Cluster similar queries", "Group the rows", "Name the URL"],
        ["Outline", "Suggest headings", "Cut the ones that are a different intent"],
        ["Explain a coverage export", "Translate the status", "Open the URL and confirm"],
        ["State a ranking factor", "Often invents one", "Quote Google’s docs or do not say it"]
      ]
    },
    faqs: [
      { q: "Will Google penalize AI-written SEO content?", a: "Google’s guidance is about helpfulness and originality, not about which software touched the draft. A thin AI page can fail. A useful page you edited can stand. The byline and the facts still have to be true." },
      { q: "Can I ask an assistant for keyword volume?", a: "You can ask. Treat the number as fiction until a real keyword tool or your own Search Console shows it. Models invent precise statistics." },
      { q: "Should the assistant choose the title?", a: "It can propose three. You pick the one that matches the intent you already chose in [[/seo/on-page-seo/|on-page SEO]]." }
    ],
    sources: [
      { title: "Google Search’s guidance about AI-generated content", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" },
      { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" }
    ]
  },
  "ai-search/aeo": {
    h1: "What Is Answer Engine Optimization?",
    metaTitle: "What Is AEO?",
    metaDescription: "AEO means putting a direct, accurate answer under the question. It is a writing habit. It does not force a snippet, an AI Overview, or a chat citation.",
    answer: "Answer engine optimization (AEO) means writing so the question has a direct, accurate answer near the heading, with the detail underneath. Featured snippets made the habit familiar. AI answers made the phrase popular again. The habit does not force anyone to quote you.",
    sections: [
      {
        heading: "What does a quotable answer look like?",
        paragraphs: [
          "One or two sentences that a stranger could read aloud and understand, without the previous paragraph. Then the caveat. Then the steps or the table. If the first paragraph is a story about how important the topic is, there is no answer yet.",
          "[[/articles/what-is-aeo.html|What is AEO]] is the short definition. This page is the edit: I read the opening and ask whether it could be lifted without lying. [[/articles/seo-vs-aeo-geo.html|SEO vs AEO vs GEO]] keeps the labels from turning into three products."
        ]
      },
      {
        heading: "What do AEO sellers add that you should not?",
        paragraphs: [
          "They add a guarantee of snippets, a secret schema type, and a claim that AEO replaced SEO. Google’s own guide says optimizing for its generative Search features is still SEO, because those features retrieve pages from the Search index. A clear answer on a noindex URL is invisible.",
          "Question headings help people scan. They are not a spell. [[/seo/on-page-seo/|On-page SEO]] already asked for this structure before the acronym was fashionable."
        ]
      },
      {
        heading: "How do you practice AEO on a page you are about to ship?",
        paragraphs: [
          "Write the H1 as the question. Write the next paragraph as the answer, including the limit. Add a heading for each follow-up a skeptical reader would ask. Cite the document when the claim is not yours. Link the narrower page instead of stuffing its whole topic in.",
          "Then check retrieval. [[/seo/technical-seo/|Technical SEO]] still decides whether the answer can be fetched. [[/ai-search/optimization/|AI search optimization]] is the same habit applied across the cluster."
        ]
      }
    ],
    table: {
      heading: "AEO as an edit, not a channel",
      headers: ["Do", "Because", "Do not"],
      rows: [
        ["Answer in the first paragraph", "Readers and extractors both start there", "Open with a history lesson"],
        ["Put the limit in the answer", "A half-true quote is worse than no quote", "Promise a citation"],
        ["Use the question as the H2", "The passage has a label", "Hide the answer in a bullet on a sales page"],
        ["Keep the URL indexable", "Retrieval needs a page", "noindex the pretty answer"]
      ]
    },
    faqs: [
      { q: "Is AEO different from featured-snippet optimization?", a: "The writing habit is the same: a direct answer. The surfaces changed. You still do not control which surface lifts the paragraph." },
      { q: "Do I need FAQ schema for AEO?", a: "You need a visible answer. FAQ markup is optional, and it is not a ranking switch. Use it only when the page truly is a set of questions and the visible text matches." },
      { q: "Can every page be an AEO page?", a: "Every page can open with a clear point. Not every page should be a pile of questions you do not answer. A procedure can start with the result, then the steps." }
    ],
    sources: [
      { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
      { title: "Featured snippets — Google Search Central", url: "https://developers.google.com/search/docs/appearance/featured-snippets" }
    ]
  },
  "ai-search/geo": {
    h1: "What Is Generative Engine Optimization?",
    metaTitle: "What Is GEO?",
    metaDescription: "GEO is an industry name, born in a 2023 research paper, for being mentioned inside generated answers. Google still treats that work as SEO. Nobody can sell you a citation.",
    answer: "Generative engine optimization (GEO) is a name, from a 2023 research paper and then from marketing, for trying to be mentioned inside an AI-written answer. It is not a Google product. On Google Search, the work underneath is still SEO: be retrieved, be specific, and be accurate enough to cite.",
    sections: [
      {
        heading: "Where did the term come from?",
        paragraphs: [
          "Researchers published “GEO: Generative Engine Optimization” about visibility inside generative answers in an experimental setting. Marketers then used GEO for everything from “add statistics” to “buy mentions.” The paper is not a ranking manual, and it is not Google’s documentation.",
          "[[/articles/what-is-geo.html|What is GEO]] keeps that history short. I use the word on this site because people search for it, and because leaving it undefined lets sellers define it as a retainer."
        ]
      },
      {
        heading: "What does Google say instead?",
        paragraphs: [
          "Google’s guide to generative AI features says those features are grounded in core Search ranking systems. Retrieval pulls pages from the index. Query fan-out runs related searches. From Search’s point of view, optimizing for that experience is SEO. The guide also points people evaluating third-party AEO or GEO advice back to caution about third-party SEO claims.",
          "So a GEO checklist that starts with a new file, a new schema, or a citation guarantee is selling a side door. The front door is [[/seo/|ordinary SEO]] plus a page that says something a summary could not."
        ]
      },
      {
        heading: "What original detail is worth adding?",
        paragraphs: [
          "A decision rule, a limit, or a worked example from work you did. “We do not index filter URLs when they only reorder the same products” is citable. “GEO is the future of search” is not. The first is a claim someone can use. The second is a sentence an assistant could write without you.",
          "[[/ai-search/aeo/|AEO]] is the writing shape. GEO, in the honest sense, is just that shape plus something that is actually yours. [[/articles/optimize-for-ai-search.html|How to optimize for AI search]] is the page-level version."
        ]
      }
    ],
    table: {
      heading: "Keep the label, drop the pitch",
      headers: ["You will hear", "What it really asks for", "What it cannot deliver"],
      rows: [
        ["Optimize for ChatGPT", "A reachable, specific page", "A guaranteed mention"],
        ["Add entities and statistics", "Accurate, sourced facts", "A score for stuffing names"],
        ["GEO is separate from SEO", "A new invoice", "A second Google index"],
        ["Be the source", "A claim others lack", "Credit for rewriting the top ten"]
      ]
    },
    faqs: [
      { q: "Should I hire a GEO agency?", a: "Hire help for crawl issues, original research, and editing. Do not hire a promise that ChatGPT, Perplexity, or Gemini will cite you. They cannot know that." },
      { q: "Does the GEO paper prove a tactic?", a: "It shows that, in one experimental setup, some rewrites changed how often a page was used. That is not a durable ranking factor list, and it is not permission to pad pages with fake numbers." },
      { q: "Is GEO the same as AEO?", a: "People use them loosely. I use AEO for the direct-answer habit and GEO for the industry name around generated answers. The work on the URL is shared, and [[/articles/seo-vs-aeo-geo.html|the comparison]] keeps them in one table." }
    ],
    sources: [
      { title: "GEO: Generative Engine Optimization (Aggarwal et al.)", url: "https://arxiv.org/abs/2311.09735" },
      { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" }
    ]
  },
  "ai-search/optimization": {
    h1: "How Do You Optimize a Page for AI Search?",
    metaTitle: "AI Search Optimization",
    metaDescription: "AI search optimization means a page that can be retrieved and is specific enough to quote. Indexation, a clear claim, a source, and an update beat any secret markup.",
    answer: "Optimizing for AI search means making a page retrievable and worth quoting. If a system fetches web pages and then writes an answer, your URL has to be indexed, specific, and accurate. There is no extra markup that skips that step, and there is no way to purchase the citation.",
    sections: [
      {
        heading: "What has to be true before the wording matters?",
        paragraphs: [
          "The canonical URL returns 200, is not blocked, and is not accidentally noindex. A page that fails [[/seo/technical-seo/|technical SEO]] is not a candidate for a grounded answer. I start there even when the brief says “AI visibility.”",
          "[[/articles/optimize-for-ai-search.html|How to optimize content for AI search]] is the short checklist. This hub is the reason the checklist starts with access instead of with a prompt."
        ]
      },
      {
        heading: "What makes a passage worth using?",
        paragraphs: [
          "A single claim, the condition where it is true, and the source if you did not generate the fact yourself. Pages that mix a definition, a statistic, and a pitch in one paragraph are hard to quote without distorting them. I split those.",
          "Original detail beats a cleaner paraphrase. Google’s guide favors unique, people-first information over commodity summaries a model could rewrite. If your page and three competitors open with the same sentence, none of you has a reason to be the citation."
        ],
        bullets: [
          "Name the author and the date you last checked the claim.",
          "Update the page when the product or the policy changes.",
          "Link the deeper cluster page instead of repeating it.",
          "Show the source in the page, not only in a footnote nobody expanded."
        ]
      },
      {
        heading: "Which “AI SEO” tasks are a waste of the afternoon?",
        paragraphs: [
          "Hiding keywords for machines. Stuffing entity names. Publishing a second, thinner version of the same article “for LLMs.” Asking a model to rewrite your competitors and calling it research. None of those create a page a careful system should prefer.",
          "Spend the afternoon on one URL: the answer, the table, the limit, and the internal links. [[/ai-search/aeo/|AEO]] is the shape. [[/ai-search/geo/|GEO]] is the reminder not to buy the outcome."
        ]
      }
    ],
    table: {
      heading: "A page that can be used in an answer",
      headers: ["Requirement", "How you check", "Not a substitute"],
      rows: [
        ["Retrievable", "200, allowed, indexable", "A secret schema type"],
        ["Specific", "The first paragraph states the decision", "A longer introduction"],
        ["Sourced", "A primary document is linked", "“Studies show” with no study"],
        ["Maintained", "The date matches a real edit", "A plugin that only changes the timestamp"]
      ]
    },
    faqs: [
      { q: "Does llms.txt make a page rank?", a: "No file you add beside the page replaces indexing and usefulness. I do not treat extra instruction files as a ranking tactic, and I would not pay someone to install one as the strategy." },
      { q: "Should I write shorter pages for AI?", a: "Write the length the question needs. A short answer at the top helps. Cutting the evidence so the page is “chunk sized” just makes a thinner source." },
      { q: "Will this get me into AI Overviews?", a: "It makes you eligible to be retrieved if you were not. It does not place you. [[/ai-search/google-ai-overviews/|AI Overviews]] explains what Google says those boxes are." }
    ],
    sources: [
      { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
      { title: "Attribution and factuality in Search generative AI features", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality" }
    ]
  },
  "ai-search/chatgpt-search": {
    h1: "How Does ChatGPT Search Choose Pages?",
    metaTitle: "ChatGPT Search",
    metaDescription: "Some chat products browse the web and show links. Their selection rules are not a published ranking guide. A page still has to be reachable and specific enough to quote.",
    answer: "Chat products that browse can show links to web pages. Their selection methods are not published as a stable ranking guide, and they change. There is no ChatGPT markup that guarantees a mention. A page that is reachable, specific, and safe to quote is the only work that transfers.",
    sections: [
      {
        heading: "What can you influence, and what is closed?",
        paragraphs: [
          "If the product fetches a live page, you can influence whether that page exists, loads, and says something precise. If the product answers from a stored model with no browse step, you may not be able to influence that answer at all. I separate those cases before I promise a client anything.",
          "[[/ai-search/google-ai-overviews/|AI Overviews]] are a Google Search feature with Google’s own documentation. ChatGPT search is a different product. Advice that treats them as one switch is how people buy the wrong project."
        ]
      },
      {
        heading: "How should the page read if a chat might quote it?",
        paragraphs: [
          "The same way it should read for a careful person. Define the term. Answer the question. Name the limit. Link the source. A paragraph written “for the model” in a stiff, keyworded voice is a worse quote and a worse article.",
          "[[/ai-search/aeo/|AEO]] is that writing. [[/ai-search/optimization/|AI search optimization]] adds the index check. Do those, and you have done the ChatGPT-search work that is actually available to you."
        ]
      },
      {
        heading: "What do I refuse to sell as ChatGPT SEO?",
        paragraphs: [
          "A bot that pings the product until your brand appears. A claim that mentioning competitors will make the model trust you. A schema type that “submits” you to ChatGPT. None of those are a documented submission path.",
          "If someone asks “how do I show up in ChatGPT,” I show them a page that deserves to be quoted and ask whether it is indexed. That is the whole engagement. The [[/ai-search/|pillar]] says the same thing without the product name."
        ]
      }
    ],
    table: {
      heading: "Three different machines",
      headers: ["System", "What it might use", "Your lever"],
      rows: [
        ["A chat with browsing", "Live pages", "A reachable, specific URL"],
        ["A chat without browsing", "Stored training", "Often none, until the product changes"],
        ["Google AI Overviews", "The Search index", "Ordinary SEO, per Google’s guide"]
      ]
    },
    faqs: [
      { q: "Should I add a special meta tag for ChatGPT?", a: "No. I have not seen a tag that reserves a mention. Spend the hour on the opening paragraph." },
      { q: "Do brand mentions in other articles help?", a: "They can associate your name with a topic when a system reads those articles. They are not a button. Earn them by being the page worth mentioning, which is [[/seo/link-building/|link building]] without the scheme." },
      { q: "Can I measure ChatGPT referrals reliably?", a: "Sometimes a referrer shows up in analytics, and sometimes it does not. Do not build a monthly target around a number the product does not owe you." }
    ],
    sources: [
      { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
      { title: "Google Search’s guidance about AI-generated content", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" }
    ]
  },
  "ai-search/google-ai-overviews": {
    h1: "What Are Google AI Overviews?",
    metaTitle: "Google AI Overviews",
    metaDescription: "AI Overviews are generative features on Google Search, grounded in Search results. You do not opt in with a tag. A page that cannot appear in Search is not a candidate.",
    answer: "AI Overviews are generative features on Google Search. Google’s documentation describes them as grounded in Search: pages are retrieved from the index, and links in the overview are meant to support the statements. You do not opt in with a special tag. A URL that is not eligible to appear in Search is not a candidate.",
    sections: [
      {
        heading: "How does Google say an Overview is built?",
        paragraphs: [
          "The guide describes retrieval-augmented generation. Ranking systems fetch relevant pages, and the model uses passages from those pages, with links. It also describes query fan-out: related searches that pull in more pages than the words the person typed.",
          "That is why “write for the exact keyword only” is a weak plan. A page can be retrieved for a nearby question. It still has to be a real page about that neighborhood of the topic. [[/ai-search/optimization/|AI search optimization]] is the practical response to fan-out, not a second site."
        ]
      },
      {
        heading: "What should you do if an Overview is eating the click?",
        paragraphs: [
          "Make the page worth the click that remains. The overview can state the definition. Your page should hold the decision, the table, the exception, and the next step. If your page was only the definition, the overview did not steal a visit you had earned. It replaced a thin page.",
          "I would not respond by publishing ten shorter pages that each repeat one sentence. That is how sites lose the index battle described in [[/seo/on-page-seo/|on-page SEO]]. One strong URL, linked from the [[/seo/|SEO pillar]], is the better reply."
        ]
      },
      {
        heading: "What can you not force?",
        paragraphs: [
          "You cannot force the overview to appear, to include you, or to keep a link stable. The feature changes. Eligibility is not a ranking you purchase. [[/articles/seo-vs-aeo-geo.html|SEO vs AEO vs GEO]] is the page I send people who have been told otherwise.",
          "Attribution docs explain that links in generative features are there to support the statements and to send people to the source. Your job is to be a source that supports a statement without embarrassing the person who clicked."
        ]
      }
    ],
    table: {
      heading: "If you want to be eligible",
      headers: ["Google’s piece", "Your piece", "Not your piece"],
      rows: [
        ["Retrieval from the index", "Be indexed and relevant", "A toggle in Search Console"],
        ["Passages that support a line", "A clean, true paragraph", "Hidden text"],
        ["Links under the overview", "A page that deserves the click", "A guaranteed slot"],
        ["Query fan-out", "Cover the real sub-question on its own URL", "A page that stuffs every variant"]
      ]
    },
    faqs: [
      { q: "How do I turn on AI Overviews for my site?", a: "You don’t. There is no opt-in. Be eligible for Search, and be useful enough that a link would help the reader." },
      { q: "Do AI Overviews mean SEO is over?", a: "Google’s guide says the opposite: the features are rooted in Search systems, so the work is still SEO. What changed is that a thin definition may no longer earn the click." },
      { q: "Should I block AI Overviews?", a: "Blocking your way out of Search features is rarely the business goal. If a specific control exists for a preview and you have a policy reason, read the current Google doc. Do not invent a robots rule from a forum." }
    ],
    sources: [
      { title: "Google’s guide to generative AI features on Search", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
      { title: "Attribution and factuality in Search generative AI features", url: "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality" }
    ]
  },
  "ai-search/ai-content": {
    h1: "How Do You Edit AI-Written Content?",
    metaTitle: "AI Content Optimization",
    metaDescription: "An AI draft is a first pass. Edit it until a person could defend every claim, cut the generic opener, and add the decision only you can make.",
    answer: "AI content optimization is the edit that turns a draft into a page a person would trust. Cut the generic opening, check every factual claim against a source, and add the decision or example the model did not have. A smooth draft is not a finished page.",
    sections: [
      {
        heading: "What do I delete first?",
        paragraphs: [
          "The opener that says the topic is important and rapidly evolving. The list of tips that could sit on any site. The fake specificity: a percentage, a year, or a “Google confirmed” with no document. Those are the fingerprints of a draft that has not met a source.",
          "Then I read the H1 and the first paragraph against the query. If they answer a neighboring question, the draft is for a different URL. [[/seo/on-page-seo/|On-page SEO]] is that test. [[/ai-search/ai-for-seo/|AI for SEO]] is why the model was allowed to draft at all."
        ]
      },
      {
        heading: "What do I add that the model could not know?",
        paragraphs: [
          "The rule I actually use. The case where the rule fails. The page on this site that does the next step. Those sentences are the reason to publish. Without them, I am competing with every other site that pressed the same button.",
          "Google’s helpful-content guidance and its note on AI-generated content point the same direction: people-first, original where it matters, not a factory of summaries. [[/ai-search/geo/|GEO]] is what happens when someone skips this edit and tries to sell the draft as optimization."
        ]
      },
      {
        heading: "How should the byline and the date work?",
        paragraphs: [
          "A person who checked the page is the author. The date changes when the claims were reviewed, not when a plugin touched the file. If an assistant helped, I do not need a badge on every paragraph, but I also do not pretend a model had the experience.",
          "[[/resources/content-brief-template/|The content brief]] is where this standard starts, before the draft exists: the query, the source list, and the original point you insist on keeping."
        ]
      }
    ],
    table: {
      heading: "A draft versus a page",
      headers: ["Leave it if", "Rewrite it if", "Delete it if"],
      rows: [
        ["The sentence matches a source you opened", "The tone is stiff but the fact is right", "The number has no source"],
        ["It states a limit", "It states a benefit with no condition", "It promises a ranking or a citation"],
        ["It links to the next real page", "It links to a vague homepage", "It only links to whoever paid"]
      ]
    },
    faqs: [
      { q: "Do I have to disclose that AI helped?", a: "Disclose what a reader needs in order to trust the page. A byline and sources matter more than a badge. Do not claim first-hand experience the model invented." },
      { q: "Can I rank with only AI drafts?", a: "You can publish them. Whether they deserve to be retrieved depends on whether anything remains after the edit. A site made of unedited drafts is a commodity site." },
      { q: "How long should the edit take?", a: "Longer than the draft. If the edit is a two-minute skim, you did not check the claims. I would rather ship one page a week that you can defend." }
    ],
    sources: [
      { title: "Google Search’s guidance about AI-generated content", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" },
      { title: "Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" }
    ]
  },
  "ai-search/automation": {
    h1: "What Marketing Work Should You Automate?",
    metaTitle: "AI Automation",
    metaDescription: "Automate a marketing task when the input is stable and a person can check the output. Do not automate unsupervised publishing or claims that need a source.",
    answer: "Automate a marketing task when the input is stable and the output can be checked: pulling a Search Console export, resizing images, filing a brief, or reminding you that a dated guide is old. Do not automate the moment a claim meets a source, and do not automate unsupervised publishing.",
    sections: [
      {
        heading: "Which tasks survive automation?",
        paragraphs: [
          "A task survives if a wrong output is obvious and cheap. A missed resize is obvious. A wrong statement about Google’s spam policy is not cheap. I automate the fetch and the reminder. I keep the sentence.",
          "[[/resources/prompt-library/|The prompt library]] is for the drafting steps you repeat. It is not a publishing button. [[/ai-search/ai-content/|AI content]] is the gate after the draft."
        ]
      },
      {
        heading: "Where does a workflow still need a person?",
        paragraphs: [
          "Choosing the URL’s intent. Approving a factual claim. Deciding that a page is ready for [[/seo/link-building/|an ask]]. Sending the page live when the index rules are right. Those are approvals, and an automation that skips them will scale the mistake.",
          "A useful stack is boring: the export, the sheet, the brief, the calendar reminder to recheck a page that cites a price or a policy. [[/seo/reporting/|SEO reporting]] can be assembled from the export. The interpretation stays with you."
        ]
      },
      {
        heading: "How do you name the tool without worshipping it?",
        paragraphs: [
          "Write down what the step does in verbs. “Fetch last month’s queries” is a step. “Let the agent run SEO” is a mood. When the tool changes names, the verb still tells you whether you need it.",
          "If a workflow’s main benefit is that nobody reads the page, it is the wrong workflow. The [[/ai-search/|AI search pillar]] exists because unread pages do not become trustworthy citations."
        ]
      }
    ],
    table: {
      heading: "Automate the chore, not the judgment",
      headers: ["Step", "Automate", "A person signs"],
      rows: [
        ["Pull Search Console", "Yes", "Which URL is the problem"],
        ["Draft an outline from a brief", "Yes", "Whether the brief was the right intent"],
        ["Publish on a schedule", "Only after approval", "The approval itself"],
        ["Rewrite a policy page from memory", "No", "The primary document"]
      ]
    },
    faqs: [
      { q: "Can an agent publish the blog?", a: "It can push a file. It should not be the editor of record. Keep a person on the claim. Otherwise you have automated a liability." },
      { q: "What is the smallest useful automation?", a: "A monthly reminder plus an export of queries for the URLs you shipped. That beats a stack diagram you never run." },
      { q: "Does automation help AEO?", a: "It can remind you to refresh a dated answer. It cannot invent an answer that was never true. The quotable sentence is still an edit." }
    ],
    sources: [
      { title: "Google Search’s guidance about AI-generated content", url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content" },
      { title: "Google Search Console", url: "https://search.google.com/search-console" }
    ]
  }
};
