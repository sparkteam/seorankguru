# SEO Rank Guru

Educational site for SEO, AI search, blogging, WordPress, and digital marketing. The live site is static HTML on Cloudflare Pages. WordPress is not connected to this domain.

## Edit content

- Articles: `src/content/articles.mjs`
- Hubs, resources, policies, author: `src/content/site.mjs`
- Design: `css/site.css`
- Behavior: `js/site.js`

Rebuild:

```powershell
node src/build.mjs
```

Preview:

```powershell
npx --yes serve .
```

Open `http://localhost:3000/`. Absolute paths such as `/css/site.css` need a local server. Opening `index.html` as a file will not load them.

## Deploy

This replaces the live site. Read `migration-inventory.md` first.

```powershell
npx wrangler pages deploy . --project-name=seorankguru --branch=main --commit-dirty=true
```

Newsletter and contact forms post to FormSubmit for `info@seorankguru.com`. The first submission must be confirmed from that inbox.

## Add an article

Add an object to `articles` with `slug`, `title`, `description`, `section`, `hub`, `tags`, `published`, `updated`, `excerpt`, `summary`, `figure`, `sources`, `related`, and `body`. Run the build. The homepage counts, blog, hubs, sitemap, and search index update from that list.
