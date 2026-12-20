import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { covers } from "./content/covers.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets", "covers");
mkdirSync(outDir, { recursive: true });

const ink = "#14532d";
const green = "#16A34A";
const mint = "#86efac";
const leaf = "#4ade80";
const slate = "#64748B";
const line = "#E2E8F0";
const paper = "#ffffff";
const wash = "#F8FAFC";
const navy = "#111827";

function frame(inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <rect width="1200" height="675" fill="${wash}"/>
  <circle cx="1080" cy="80" r="160" fill="#dcfce7" opacity="0.7"/>
  <circle cx="90" cy="620" r="140" fill="#ecfdf5"/>
  <rect x="0" y="0" width="16" height="675" fill="${ink}"/>
  ${inner}
</svg>`;
}

function card(x, y, w, h, fill = paper) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${line}" stroke-width="2"/>`;
}

function bar(x, y, w, h = 10, fill = green) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;
}

const scenes = {
  "what-is-seo": () => frame(`
    ${card(90, 150, 220, 280)}
    <circle cx="200" cy="230" r="42" fill="${ink}"/>
    <circle cx="200" cy="230" r="18" fill="${mint}"/>
    ${bar(130, 310, 140, 12, leaf)}
    ${bar(130, 340, 100, 10, line)}
    ${bar(130, 366, 120, 10, line)}
    <path d="M330 290 H430" stroke="${green}" stroke-width="8" stroke-linecap="round"/>
    <polygon points="430,274 458,290 430,306" fill="${green}"/>
    ${card(470, 120, 260, 340)}
    <rect x="470" y="120" width="260" height="48" rx="16" fill="${ink}"/>
    <rect x="470" y="152" width="260" height="16" fill="${ink}"/>
    ${bar(500, 210, 180, 14, leaf)}
    ${bar(500, 246, 200, 10, line)}
    ${bar(500, 274, 160, 10, line)}
    ${bar(500, 302, 190, 10, line)}
    ${bar(500, 360, 90, 12, green)}
    <path d="M750 290 H850" stroke="${green}" stroke-width="8" stroke-linecap="round"/>
    <polygon points="850,274 878,290 850,306" fill="${green}"/>
    ${card(890, 170, 230, 250)}
    <circle cx="980" cy="250" r="36" fill="none" stroke="${ink}" stroke-width="10"/>
    <path d="M1006 276 L1048 318" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
    ${bar(930, 340, 150, 12, leaf)}
    ${bar(930, 368, 110, 10, line)}
  `),
  "on-page-seo": () => frame(`
    ${card(180, 90, 840, 500)}
    <rect x="180" y="90" width="840" height="64" rx="16" fill="${ink}"/>
    <rect x="180" y="130" width="840" height="24" fill="${ink}"/>
    <circle cx="214" cy="122" r="8" fill="${mint}"/>
    <circle cx="240" cy="122" r="8" fill="${leaf}"/>
    <circle cx="266" cy="122" r="8" fill="#fff"/>
    ${bar(230, 200, 420, 22, ink)}
    ${bar(230, 250, 280, 14, green)}
    ${bar(230, 290, 620, 12, line)}
    ${bar(230, 322, 580, 12, line)}
    ${bar(230, 354, 500, 12, line)}
    <rect x="230" y="400" width="200" height="120" rx="12" fill="#ecfdf5" stroke="${green}" stroke-width="2"/>
    <rect x="460" y="400" width="200" height="120" rx="12" fill="#f0fdf4" stroke="${line}" stroke-width="2"/>
    <rect x="690" y="400" width="250" height="120" rx="12" fill="#f8fafc" stroke="${line}" stroke-width="2"/>
    ${bar(250, 440, 120, 10, green)}
    ${bar(480, 440, 140, 10, slate)}
    ${bar(710, 440, 160, 10, slate)}
  `),
  "what-is-off-page-seo": () => frame(`
    ${card(470, 180, 280, 320)}
    <rect x="470" y="180" width="280" height="52" fill="${ink}"/>
    ${bar(510, 270, 200, 14, leaf)}
    ${bar(510, 306, 160, 10, line)}
    ${bar(510, 334, 180, 10, line)}
    ${bar(510, 390, 90, 12, green)}
    ${card(90, 80, 180, 140)}
    ${bar(114, 120, 120, 10, slate)}
    ${bar(114, 148, 90, 8, line)}
    ${card(90, 450, 180, 140)}
    ${bar(114, 490, 120, 10, slate)}
    ${bar(114, 518, 90, 8, line)}
    ${card(930, 80, 180, 140)}
    ${bar(954, 120, 120, 10, slate)}
    ${bar(954, 148, 90, 8, line)}
    ${card(930, 450, 180, 140)}
    ${bar(954, 490, 120, 10, slate)}
    ${bar(954, 518, 90, 8, line)}
    <path d="M270 150 C360 150, 400 240, 470 260" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M270 520 C360 520, 400 430, 470 410" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M930 150 C840 150, 800 240, 750 260" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M930 520 C840 520, 800 430, 750 410" fill="none" stroke="${green}" stroke-width="6"/>
  `),
  "10-seo-best-practices": () => frame(`
    ${[0, 1, 2, 3, 4].map((i) => {
      const x = 120 + i * 200;
      return `${card(x, 140, 170, 160)}<circle cx="${x + 85}" cy="200" r="22" fill="${i % 2 ? green : ink}"/><rect x="${x + 40}" y="246" width="90" height="10" rx="5" fill="${line}"/>`;
    }).join("")}
    ${[0, 1, 2, 3, 4].map((i) => {
      const x = 120 + i * 200;
      return `${card(x, 360, 170, 160)}<circle cx="${x + 85}" cy="420" r="22" fill="${i % 2 ? ink : green}"/><rect x="${x + 40}" y="466" width="90" height="10" rx="5" fill="${line}"/>`;
    }).join("")}
  `),
  "technical-seo-checklist": () => frame(`
    ${card(90, 110, 420, 460)}
    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const y = 160 + i * 64;
      return `<rect x="130" y="${y}" width="28" height="28" rx="6" fill="${i < 4 ? green : paper}" stroke="${green}" stroke-width="3"/>${i < 4 ? `<path d="M136 ${y + 14} l8 8 14-16" fill="none" stroke="#fff" stroke-width="3"/>` : ""}${bar(176, y + 8, 260, 12, i < 4 ? ink : line)}`;
    }).join("")}
    ${card(580, 150, 240, 180, ink)}
    <rect x="620" y="190" width="160" height="18" rx="4" fill="${mint}"/>
    <rect x="620" y="224" width="160" height="18" rx="4" fill="${leaf}"/>
    <rect x="620" y="258" width="160" height="18" rx="4" fill="#fff"/>
    ${card(860, 250, 240, 260)}
    ${bar(900, 300, 160, 12, green)}
    ${bar(900, 336, 140, 10, line)}
    ${bar(900, 364, 150, 10, line)}
    ${bar(900, 420, 80, 12, ink)}
    <path d="M820 240 H860" stroke="${green}" stroke-width="6"/>
  `),
  "keyword-research": () => frame(`
    ${card(80, 120, 320, 430, "#ecfdf5")}
    ${card(440, 120, 320, 430, "#f0fdf4")}
    ${card(800, 120, 320, 430, "#f8fafc")}
    ${[0, 1, 2].map((g) => {
      const x = 110 + g * 360;
      return `${bar(x, 160, 160, 16, g === 2 ? slate : ink)}${[0, 1, 2, 3].map((i) => `${card(x, 210 + i * 75, 260, 60)}${bar(x + 20, 234 + i * 75, 180, 10, line)}`).join("")}`;
    }).join("")}
  `),
  "seo-vs-aeo-geo": () => frame(`
    <circle cx="430" cy="300" r="170" fill="#bbf7d0" opacity="0.85"/>
    <circle cx="620" cy="300" r="170" fill="#86efac" opacity="0.7"/>
    <circle cx="525" cy="430" r="170" fill="#4ade80" opacity="0.55"/>
    ${card(455, 300, 290, 160)}
    ${bar(490, 340, 220, 14, ink)}
    ${bar(490, 372, 180, 10, line)}
    ${bar(490, 400, 140, 12, green)}
  `),
  "what-is-aeo": () => frame(`
    ${card(220, 80, 760, 520)}
    <circle cx="320" cy="170" r="36" fill="${ink}"/>
    <rect x="308" y="154" width="24" height="24" rx="4" fill="${mint}"/>
    ${bar(380, 150, 420, 18, ink)}
    ${bar(380, 186, 300, 12, green)}
    <rect x="280" y="250" width="640" height="120" rx="14" fill="#ecfdf5" stroke="${green}" stroke-width="2"/>
    ${bar(310, 285, 500, 14, ink)}
    ${bar(310, 320, 420, 10, slate)}
    ${bar(280, 410, 640, 12, line)}
    ${bar(280, 446, 580, 12, line)}
    ${bar(280, 482, 500, 12, line)}
  `),
  "what-is-geo": () => frame(`
    ${card(160, 90, 880, 250)}
    ${bar(210, 140, 520, 18, ink)}
    ${bar(210, 180, 700, 12, line)}
    ${bar(210, 212, 640, 12, line)}
    ${bar(210, 260, 180, 12, green)}
    ${card(160, 380, 260, 180)}
    ${card(470, 380, 260, 180)}
    ${card(780, 380, 260, 180)}
    ${bar(190, 430, 180, 12, green)}
    ${bar(500, 430, 180, 12, green)}
    ${bar(810, 430, 180, 12, green)}
    ${bar(190, 466, 140, 10, line)}
    ${bar(500, 466, 140, 10, line)}
    ${bar(810, 466, 140, 10, line)}
    <path d="M290 380 V340" stroke="${green}" stroke-width="6"/>
    <path d="M600 380 V340" stroke="${green}" stroke-width="6"/>
    <path d="M910 380 V340" stroke="${green}" stroke-width="6"/>
  `),
  "optimize-for-ai-search": () => frame(`
    ${card(80, 140, 280, 400)}
    ${[0, 1, 2, 3, 4].map((i) => `${bar(120, 190 + i * 60, 200, 14, i === 2 ? green : line)}`).join("")}
    <path d="M380 340 H500" stroke="${green}" stroke-width="8"/>
    <polygon points="500,324 528,340 500,356" fill="${green}"/>
    ${card(540, 120, 560, 440)}
    <rect x="540" y="120" width="560" height="56" fill="${ink}"/>
    ${bar(590, 220, 360, 18, ink)}
    ${bar(590, 264, 440, 12, line)}
    ${bar(590, 296, 400, 12, line)}
    ${bar(590, 328, 420, 12, line)}
    <rect x="590" y="380" width="200" height="110" rx="12" fill="#ecfdf5"/>
    ${bar(614, 420, 150, 12, green)}
    ${bar(614, 450, 110, 10, slate)}
  `),
  "how-google-search-works": () => frame(`
    ${card(70, 200, 240, 260)}
    <circle cx="190" cy="290" r="40" fill="${ink}"/>
    <path d="M170 290 h40 M190 270 v40" stroke="${mint}" stroke-width="8" stroke-linecap="round"/>
    ${bar(110, 360, 160, 12, leaf)}
    ${bar(110, 390, 120, 10, line)}
    <path d="M330 330 H410" stroke="${green}" stroke-width="8"/>
    <polygon points="410,314 438,330 410,346" fill="${green}"/>
    ${card(450, 160, 280, 340, ink)}
    ${[0, 1, 2, 3].map((i) => `<rect x="490" y="${210 + i * 60}" width="200" height="36" rx="8" fill="${i === 1 ? mint : "#166534"}"/>`).join("")}
    <path d="M750 330 H830" stroke="${green}" stroke-width="8"/>
    <polygon points="830,314 858,330 830,346" fill="${green}"/>
    ${card(870, 200, 250, 260)}
    <circle cx="980" cy="290" r="34" fill="none" stroke="${ink}" stroke-width="10"/>
    <path d="M1004 314 L1040 350" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
    ${bar(910, 370, 170, 12, leaf)}
    ${bar(910, 398, 130, 10, line)}
  `),
  "internal-linking": () => frame(`
    ${card(470, 80, 260, 160, ink)}
    ${bar(510, 130, 180, 14, mint)}
    ${bar(510, 164, 140, 10, "#166534")}
    ${card(120, 400, 240, 170)}
    ${card(480, 400, 240, 170)}
    ${card(840, 400, 240, 170)}
    ${bar(150, 450, 160, 12, green)}
    ${bar(510, 450, 160, 12, green)}
    ${bar(870, 450, 160, 12, green)}
    <path d="M600 240 V320 H240 V400" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M600 240 V400" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M600 240 V320 H960 V400" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M360 485 H480" stroke="${leaf}" stroke-width="6"/>
    <path d="M720 485 H840" stroke="${leaf}" stroke-width="6"/>
  `),
  "google-search-console": () => frame(`
    ${card(80, 100, 520, 480)}
    <rect x="80" y="100" width="520" height="56" fill="${ink}"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="120" y="${190 + i * 70}" width="${280 - i * 30}" height="28" rx="8" fill="${i === 0 ? green : leaf}"/>`).join("")}
    ${card(660, 100, 460, 480)}
    <rect x="660" y="100" width="460" height="56" fill="${ink}"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `${bar(700, 190 + i * 58, 340 - i * 20, 12, i % 2 ? line : slate)}`).join("")}
  `),
  "canonicals-and-duplicates": () => frame(`
    ${card(120, 120, 240, 180)}
    ${card(120, 380, 240, 180)}
    ${card(840, 120, 240, 180)}
    ${card(840, 380, 240, 180)}
    ${card(430, 200, 340, 280, ink)}
    ${bar(480, 270, 240, 16, mint)}
    ${bar(480, 314, 200, 12, "#166534")}
    ${bar(480, 360, 160, 14, leaf)}
    <path d="M360 210 H430" stroke="${green}" stroke-width="6"/>
    <path d="M360 470 H500 V480" stroke="${green}" stroke-width="6"/>
    <path d="M840 210 H770" stroke="${green}" stroke-width="6"/>
    <path d="M840 470 H700 V480" stroke="${green}" stroke-width="6"/>
  `),
  "title-tags": () => frame(`
    ${card(140, 140, 920, 400)}
    <rect x="140" y="140" width="920" height="70" rx="16" fill="${ink}"/>
    <rect x="140" y="186" width="920" height="24" fill="${ink}"/>
    <rect x="180" y="158" width="280" height="36" rx="8" fill="#166534"/>
    ${bar(200, 170, 200, 12, mint)}
    ${bar(200, 260, 520, 22, ink)}
    ${bar(200, 310, 700, 12, line)}
    ${bar(200, 346, 640, 12, line)}
    ${bar(200, 382, 580, 12, line)}
    ${bar(200, 450, 160, 14, green)}
  `),
  "robots-txt": () => frame(`
    <rect x="520" y="80" width="28" height="520" fill="${ink}"/>
    <rect x="652" y="80" width="28" height="520" fill="${ink}"/>
    <rect x="548" y="80" width="104" height="28" fill="${green}"/>
    ${card(90, 140, 340, 160)}
    ${bar(130, 190, 220, 14, green)}
    ${bar(130, 226, 160, 10, line)}
    ${card(90, 380, 340, 160)}
    ${bar(130, 430, 220, 14, slate)}
    ${bar(130, 466, 160, 10, line)}
    ${card(770, 140, 340, 160)}
    ${bar(810, 190, 220, 14, green)}
    ${bar(810, 226, 160, 10, line)}
    ${card(770, 380, 340, 160)}
    <circle cx="940" cy="460" r="28" fill="none" stroke="#b91c1c" stroke-width="8"/>
    <path d="M922 442 L958 478 M958 442 L922 478" stroke="#b91c1c" stroke-width="8"/>
    <path d="M430 220 H520" stroke="${green}" stroke-width="8"/>
    <path d="M680 220 H770" stroke="${green}" stroke-width="8"/>
    <path d="M430 460 H520" stroke="${slate}" stroke-width="8"/>
  `),
  "xml-sitemaps": () => frame(`
    ${card(280, 70, 640, 540)}
    <rect x="280" y="70" width="640" height="64" fill="${ink}"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="330" y="${170 + i * 66}" width="18" height="18" rx="4" fill="${green}"/>${bar(368, 172 + i * 66, 460 - i * 30, 14, i === 5 ? line : ink)}`).join("")}
  `),
  "image-seo": () => frame(`
    ${card(90, 120, 620, 440)}
    <rect x="130" y="160" width="540" height="280" rx="12" fill="#dcfce7"/>
    <circle cx="250" cy="250" r="36" fill="${ink}"/>
    <path d="M160 400 L280 280 L380 360 L470 250 L640 400 Z" fill="${green}"/>
    ${bar(130, 470, 280, 12, slate)}
    ${card(760, 160, 340, 360)}
    ${bar(800, 220, 240, 16, ink)}
    ${bar(800, 264, 200, 12, line)}
    ${bar(800, 300, 220, 12, line)}
    <rect x="800" y="360" width="160" height="90" rx="12" fill="#ecfdf5"/>
    ${bar(824, 396, 110, 12, green)}
  `),
  "redirects": () => frame(`
    ${card(90, 200, 340, 260)}
    ${bar(130, 260, 220, 14, slate)}
    ${bar(130, 300, 180, 10, line)}
    ${bar(130, 360, 90, 12, line)}
    <path d="M460 330 H700" stroke="${green}" stroke-width="12" stroke-linecap="round"/>
    <polygon points="700,306 748,330 700,354" fill="${green}"/>
    ${card(770, 200, 340, 260, ink)}
    ${bar(810, 260, 220, 14, mint)}
    ${bar(810, 300, 180, 10, "#166534")}
    ${bar(810, 360, 90, 12, leaf)}
  `),
  "update-old-content": () => frame(`
    ${card(160, 100, 560, 480)}
    ${bar(210, 160, 360, 18, ink)}
    ${bar(210, 210, 440, 12, line)}
    ${bar(210, 246, 400, 12, line)}
    ${bar(210, 282, 420, 12, line)}
    ${bar(210, 340, 300, 12, green)}
    ${bar(210, 376, 380, 12, line)}
    ${bar(210, 412, 340, 12, line)}
    <path d="M760 220 L980 180 L1020 250 L800 290 Z" fill="${ink}"/>
    <polygon points="760,220 740,250 800,290" fill="${leaf}"/>
    ${card(780, 360, 280, 180)}
    ${bar(820, 410, 180, 12, slate)}
    ${bar(820, 446, 140, 10, line)}
    <path d="M860 360 V300" stroke="${green}" stroke-width="6" stroke-dasharray="10 10"/>
  `),
  "best-seo-tools": () => frame(`
    ${card(120, 180, 280, 320)}
    <rect x="120" y="180" width="280" height="56" fill="${ink}"/>
    ${bar(160, 280, 200, 14, green)}
    ${bar(160, 320, 160, 10, line)}
    ${bar(160, 356, 180, 10, line)}
    ${card(460, 140, 280, 360)}
    <rect x="460" y="140" width="280" height="56" fill="${ink}"/>
    <circle cx="600" cy="300" r="70" fill="none" stroke="${green}" stroke-width="16"/>
    <path d="M600 300 L650 250" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
    ${card(800, 180, 280, 320)}
    <rect x="800" y="180" width="280" height="56" fill="${ink}"/>
    ${[0, 1, 2, 3].map((i) => `${bar(840, 270 + i * 46, 200, 12, i === 3 ? line : leaf)}`).join("")}
  `),
  "best-seo-blogs": () => frame(`
    ${card(180, 90, 840, 140, ink)}
    ${bar(230, 140, 420, 16, mint)}
    ${bar(230, 176, 280, 12, "#166534")}
    ${card(220, 270, 760, 120)}
    ${bar(270, 310, 380, 14, ink)}
    ${bar(270, 346, 260, 10, line)}
    ${card(260, 430, 680, 120)}
    ${bar(310, 470, 340, 14, slate)}
    ${bar(310, 506, 240, 10, line)}
  `),
  "small-business-digital-marketing": () => frame(`
    <rect x="180" y="250" width="420" height="280" fill="${ink}"/>
    <polygon points="160,250 390,120 620,250" fill="${green}"/>
    <rect x="250" y="340" width="90" height="190" fill="${mint}"/>
    <rect x="390" y="340" width="140" height="90" fill="#166534"/>
    ${card(680, 180, 400, 340)}
    ${bar(730, 240, 280, 16, ink)}
    ${bar(730, 284, 240, 12, line)}
    ${bar(730, 320, 200, 12, line)}
    <rect x="730" y="380" width="180" height="70" rx="12" fill="${green}"/>
    <path d="M600 400 H680" stroke="${leaf}" stroke-width="8"/>
  `),
  "start-a-blog": () => frame(`
    ${card(80, 180, 280, 320)}
    ${bar(120, 240, 180, 14, line)}
    ${bar(120, 276, 140, 10, line)}
    <path d="M380 340 H470" stroke="${green}" stroke-width="8"/>
    <polygon points="470,324 498,340 470,356" fill="${green}"/>
    ${card(510, 140, 280, 180)}
    ${card(510, 360, 280, 180)}
    ${card(830, 140, 280, 180)}
    ${card(830, 360, 280, 180)}
    ${bar(540, 190, 180, 12, green)}
    ${bar(540, 410, 180, 12, green)}
    ${bar(860, 190, 180, 12, ink)}
    ${bar(860, 410, 180, 12, ink)}
  `),
  "choose-web-hosting": () => frame(`
    ${[0, 1, 2, 3].map((i) => {
      const x = 90 + i * 275;
      const h = 220 + i * 40;
      const y = 500 - h;
      return `<rect x="${x}" y="${y}" width="230" height="${h}" rx="12" fill="${i === 3 ? ink : paper}" stroke="${line}" stroke-width="2"/>
        <rect x="${x + 30}" y="${y + 36}" width="170" height="16" rx="4" fill="${i === 3 ? mint : green}"/>
        <rect x="${x + 30}" y="${y + 70}" width="170" height="16" rx="4" fill="${i === 3 ? leaf : line}"/>
        <rect x="${x + 30}" y="${y + 104}" width="170" height="16" rx="4" fill="${i === 3 ? "#166534" : line}"/>`;
    }).join("")}
  `),
  "wordpress-setup": () => frame(`
    ${card(140, 90, 920, 500)}
    <rect x="140" y="90" width="920" height="70" fill="${ink}"/>
    <rect x="190" y="112" width="46" height="28" rx="6" fill="${mint}"/>
    ${bar(260, 118, 220, 14, "#166534")}
    ${card(190, 210, 380, 320)}
    ${bar(230, 260, 280, 16, ink)}
    ${bar(230, 304, 240, 12, line)}
    ${bar(230, 340, 260, 12, line)}
    ${bar(230, 400, 120, 14, green)}
    ${card(620, 210, 380, 140)}
    <rect x="660" y="250" width="36" height="28" rx="6" fill="${green}"/>
    <path d="M668 250 v-12 a10 10 0 0 1 20 0 v12" fill="none" stroke="${ink}" stroke-width="4"/>
    ${bar(716, 256, 220, 14, ink)}
    ${card(620, 380, 380, 150)}
    ${bar(660, 430, 280, 12, slate)}
    ${bar(660, 466, 200, 12, line)}
  `),
  "google-ads-beginners": () => frame(`
    ${card(80, 250, 240, 160, ink)}
    ${bar(120, 300, 160, 14, mint)}
    ${bar(120, 336, 120, 10, "#166534")}
    <path d="M320 330 H400 V180 H470" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M320 330 H470" fill="none" stroke="${green}" stroke-width="6"/>
    <path d="M320 330 H400 V480 H470" fill="none" stroke="${green}" stroke-width="6"/>
    ${card(470, 120, 240, 120)}
    ${card(470, 270, 240, 120)}
    ${card(470, 420, 240, 120)}
    ${bar(500, 165, 160, 12, green)}
    ${bar(500, 315, 160, 12, green)}
    ${bar(500, 465, 160, 12, green)}
    <path d="M710 330 H800" stroke="${green}" stroke-width="8"/>
    <polygon points="800,314 828,330 800,346" fill="${green}"/>
    ${card(840, 200, 280, 260)}
    ${bar(880, 260, 200, 16, ink)}
    ${bar(880, 304, 180, 12, line)}
    ${bar(880, 340, 160, 12, line)}
    ${bar(880, 390, 90, 12, green)}
  `),
  "ai-tools-for-marketers": () => frame(`
    ${card(80, 180, 280, 300)}
    ${bar(120, 240, 200, 14, slate)}
    ${bar(120, 276, 180, 10, line)}
    ${bar(120, 312, 190, 10, line)}
    ${bar(120, 380, 90, 12, line)}
    <path d="M380 330 H460" stroke="${green}" stroke-width="8"/>
    <polygon points="460,314 488,330 460,346" fill="${green}"/>
    ${card(500, 180, 280, 300)}
    <circle cx="640" cy="300" r="48" fill="none" stroke="${ink}" stroke-width="10"/>
    <path d="M674 334 L720 380" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
    ${bar(540, 400, 200, 12, green)}
    <path d="M800 330 H880" stroke="${green}" stroke-width="8"/>
    <polygon points="880,314 908,330 880,346" fill="${green}"/>
    ${card(920, 180, 220, 300, ink)}
    ${bar(960, 250, 140, 14, mint)}
    ${bar(960, 286, 120, 10, "#166534")}
    ${bar(960, 360, 80, 12, leaf)}
  `)
};

const missing = Object.keys(covers).filter((slug) => !scenes[slug]);
if (missing.length) {
  throw new Error(`Missing cover scenes: ${missing.join(", ")}`);
}

for (const [slug, cover] of Object.entries(covers)) {
  const svg = scenes[slug]();
  const file = join(outDir, cover.file);
  await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(file);
  console.log(cover.file);
}
