# SEO Rank Guru — fast static website

Custom **HTML/CSS** site (no WordPress, no JS frameworks). Tuned for fast loads: system fonts, one stylesheet, minimal JavaScript (mobile menu only).

## Pages

- `index.html` — Home
- `services.html`, `blog.html`, `about.html`, `contact.html`
- `articles/` — sample blog posts

## Local preview

Open `index.html` in a browser, or:

```powershell
npx --yes serve .
```

## GitHub Pages

Repo **Settings → Pages →** branch `main`, folder **`/` (root)**.

## Old WordPress mirror

The previous Wayback export lives locally in `archive/wayback-site/` (gitignored) if you still need reference HTML.

## Deploy updates

```powershell
git add -A
git commit -m "Update site"
git push
```