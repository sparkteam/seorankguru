import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const skip = new Set(["node_modules", ".git", ".wrangler", "src", "archive", "scripts", "site"]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

const files = walk(root);
const missing = new Set();
const hrefRe = /href="(\/[^"]*)"/g;
for (const file of files) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(hrefRe)) {
    const href = match[1].split("#")[0].split("?")[0];
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const target = href.endsWith("/")
      ? join(root, href.slice(1), "index.html")
      : join(root, href.slice(1));
    if (!existsSync(target)) missing.add(`${href} <- ${file.slice(root.length)}`);
  }
}
console.log(`html files ${files.length}`);
console.log(`missing ${missing.size}`);
console.log([...missing].slice(0, 50).join("\n"));
if (missing.size) process.exit(1);
