# Content migration inventory

Audit date: 12 December 2026.

## What the live site is

seorankguru.com is a static site on Cloudflare Pages (`seorankguru.pages.dev`), not a WordPress install. The connected WordPress MCP servers in this workspace point at other domains. The practical architecture is to keep Cloudflare Pages and generate the publication from `src/content` with `node src/build.mjs`.

The previous gold-on-black logo and the portfolio homepage (case-study cards, marquees, and unnamed testimonials) were replaced. Those testimonials had no verifiable names and are not carried forward.

## Wayback Machine

The pinned snapshot `https://web.archive.org/web/20261207202232/https://seorankguru.com/` and the CDX API were unavailable (Internet Archive reported services temporarily offline). Full historical HTML was not recovered. Missing bodies are marked below. Nothing was invented to fill them.

## URLs preserved or redirected

| Old URL | Status | New URL |
| --- | --- | --- |
| `/` | Rebuilt in place | `/` |
| `/about.html` and `/about/` | Rebuilt | `/about/` |
| `/blog.html` | Redirect | `/blog/` |
| `/contact.html` and `/contact/` | Rebuilt | `/contact/` |
| `/services.html` | Redirect | `/about/#collaborate` |
| `/home2.html` | Removed from output, redirect | `/` |
| `/articles/on-page-seo.html` | Expanded in place | same |
| `/articles/seo-vs-aeo-geo.html` | Expanded in place | same |
| `/articles/best-seo-tools.html` | Replaced the unfinished “13 best” stub with a real stack. No fake ranking. | same |
| `/articles/best-seo-blogs.html` | Expanded in place | same |
| `/articles/10-seo-best-practices.html` | Expanded in place | same |
| `/articles/small-business-digital-marketing.html` | Expanded in place | same |
| `/what-is-seo/` | Indexed 24 Jan 2023. Body unavailable. | `/articles/what-is-seo.html` |
| `/what-is-on-page-seo/` | Indexed 5 Nov 2023. Body unavailable. | `/articles/on-page-seo.html` |
| `/what-is-off-page-seo/` | Indexed 26 Feb 2024. Body unavailable. | `/articles/what-is-off-page-seo.html` |
| `/seo-vs-aeo-vs-geo-which-strategy-truly-dominates-search/` | Indexed 3 Dec 2025. | `/articles/seo-vs-aeo-geo.html` |
| `/how-your-small-business-can-benefit-from-digital-marketing-visibility/` | Indexed 24 Jun 2022, byline Musfiqur Rahman. | `/articles/small-business-digital-marketing.html` |
| `/musfiqur-rahman-shohel/` | Indexed profile. Live URL was serving the homepage. | `/author/musfiqur-rahman-shohel/` |

Unknown URLs previously returned the homepage with HTTP 200. `404.html` is included so the next deploy can stop that soft-404 behavior. This inventory was prepared before any production deploy.

## Author facts kept

From the indexed profile and the current contact page only: Musfiqur Rahman Shohel, founder; Banasree, Dhaka; online work since 2009; CPA marketing while a business student; diploma in Web Presence and Implementation from IDB-BISEW; more than a decade in SEO and digital marketing; info@seorankguru.com; +88 01302 860166; Facebook and LinkedIn URLs already in the footer.

Not carried forward: “Simon Jimi,” unnamed testimonials, “millions of readers,” awards, client logos, and income claims. The old small-business article’s remark about firing a sales team was not reused because this rebuild could not verify it from a recoverable page.

## Not deployed yet

Generating files in this project does not replace the live site. Deploy only after you are ready, with the current project as the backup of the previous templates (git history and this inventory).
