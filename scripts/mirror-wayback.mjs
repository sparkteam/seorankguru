import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SNAPSHOT = "20260208233729";
const SITE = "https://seorankguru.com";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "site");
const DELAY_MS = 350;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function waybackId(url) {
  return `https://web.archive.org/web/${SNAPSHOT}id_/${url}`;
}

function urlToLocalPath(urlString) {
  const u = new URL(urlString);
  if (u.hostname !== "seorankguru.com" && u.hostname !== "www.seorankguru.com") {
    return null;
  }
  let p = decodeURIComponent(u.pathname);
  if (p.endsWith("/")) p += "index.html";
  else if (!path.extname(p)) p += "/index.html";
  return p.replace(/^\//, "").replace(/:/g, "_");
}

async function fetchText(url) {
  await sleep(DELAY_MS);
  const res = await fetch(waybackId(url), {
    headers: { "User-Agent": "seorankguru-archive-mirror/1.0" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

async function fetchBinary(url) {
  await sleep(DELAY_MS);
  const res = await fetch(waybackId(url), {
    headers: { "User-Agent": "seorankguru-archive-mirror/1.0" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function extractAssetUrls(html) {
  const found = new Set();
  const patterns = [
    /(?:src|href)=["']([^"']+)["']/gi,
    /url\((['"]?)([^'")]+)\1\)/gi,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(html))) {
      const raw = m[2] ?? m[1];
      if (!raw || raw.startsWith("data:") || raw.startsWith("#")) continue;
      try {
        const abs = new URL(raw, SITE + "/");
        if (abs.hostname === "seorankguru.com" || abs.hostname === "www.seorankguru.com") {
          found.add(abs.origin + abs.pathname + (abs.search || ""));
        }
      } catch {
        /* ignore */
      }
    }
  }
  return [...found];
}

async function writeLocal(relPath, data, binary = false) {
  const full = path.join(OUT, relPath);
  await fs.mkdir(path.dirname(full), { recursive: true });
  if (binary) await fs.writeFile(full, data);
  else await fs.writeFile(full, data, "utf8");
}

async function downloadPage(url) {
  const rel = urlToLocalPath(url);
  if (!rel) return null;
  const full = path.join(OUT, rel);
  try {
    await fs.access(full);
    const html = await fs.readFile(full, "utf8");
    return { rel, html, skipped: true };
  } catch {
    /* new */
  }
  const html = await fetchText(url);
  await writeLocal(rel, html);
  return { rel, html, skipped: false };
}

async function downloadAsset(url) {
  const rel = urlToLocalPath(url);
  if (!rel) return;
  const full = path.join(OUT, rel);
  try {
    await fs.access(full);
    return;
  } catch {
    /* new */
  }
  const binary = /\.(png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|pdf|zip)$/i.test(url);
  try {
    if (binary) {
      const buf = await fetchBinary(url.split("?")[0]);
      await writeLocal(rel, buf, true);
    } else {
      const text = await fetchText(url.split("?")[0]);
      await writeLocal(rel, text);
    }
  } catch (e) {
    console.warn("asset skip:", url, e.message);
  }
}

async function main() {
  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(OUT, { recursive: true });

  const indexXml = await fetchText(`${SITE}/sitemap_index.xml`);
  const sitemapUrls = extractLocs(indexXml).filter((u) => u.includes("seorankguru.com"));

  const pageUrls = new Set([`${SITE}/`]);
  for (const sm of sitemapUrls) {
    const xml = await fetchText(sm);
    for (const loc of extractLocs(xml)) {
      if (loc.includes("seorankguru.com")) pageUrls.add(loc.split("?")[0]);
    }
  }

  console.log(`Pages to mirror: ${pageUrls.size}`);
  const assetUrls = new Set();

  let i = 0;
  for (const url of pageUrls) {
    i++;
    process.stdout.write(`\rPage ${i}/${pageUrls.size}`);
    try {
      const result = await downloadPage(url);
      if (result?.html) {
        for (const a of extractAssetUrls(result.html)) assetUrls.add(a.split("?")[0]);
      }
    } catch (e) {
      console.warn("\npage skip:", url, e.message);
    }
  }
  console.log(`\nAssets queued: ${assetUrls.size}`);

  let j = 0;
  for (const url of assetUrls) {
    j++;
    if (j % 25 === 0) process.stdout.write(`\rAsset ${j}/${assetUrls.size}`);
    await downloadAsset(url);
  }
  console.log(`\nDone. Output: ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});