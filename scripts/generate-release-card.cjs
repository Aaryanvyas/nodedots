/* nodedots 0.3.0 release card, in the brand-asset style. Writes SVG + PNG
 * pairs to public/brand. Run with Playwright available (see generate-brand-assets). */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.NODEDOTS_PLAYWRIGHT_MODULE || 'playwright');
const out = path.join(process.cwd(), 'public', 'brand');
fs.mkdirSync(out, { recursive: true });

const t = { bg: '#1a1030', fg: '#ffffff', muted: '#a69dbd', dot: '#3a2e54', rule: '#2f2547', card: '#221839', cardLine: '#3a2e54', confirmed: '#3fbf8a', action: '#b4a2ff' };
const sans = 'Geist, Inter, Arial, Helvetica, sans-serif';
const mono = '\'Geist Mono\', \'DejaVu Sans Mono\', Menlo, monospace';
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const text = (x, y, size, color, content, weight = 400, extra = '', family = sans) => `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${color}" ${extra}>${esc(content)}</text>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><title>nodedots 0.3.0</title>${body}</svg>`;

let markCount = 0;
const mark = (x, y, size, color) => {
  const id = `trace${(markCount += 1)}`;
  return `<g transform="translate(${x} ${y}) scale(${size / 64})"><g transform="translate(12 12) scale(.8333)"><defs><mask id="${id}"><rect width="48" height="48" fill="#fff"/><circle cx="19.5" cy="28.5" r="9" fill="#000"/><path d="M19.5 28.5L44 4" stroke="#000" stroke-width="3"/></mask></defs><rect x="6" y="6" width="36" height="36" rx="9" fill="${color}" mask="url(#${id})"/></g></g>`;
};
const lockup = (x, y, size = 30) => mark(x - size * .4, y - size * 1.4, size * 2.13, t.fg) + text(x + size * 1.72, y, size, t.fg, 'NodeDots', 600, 'letter-spacing="-.03em"');
const headline = (x, y, size, lines) => lines.map((line, i) => text(x, y + i * size * 1.06, size, t.fg, line, 600, `letter-spacing="${-size * .045}"`)).join('');
const prompt = (x, y, size, command, anchor = 'start') => `<text x="${x}" y="${y}" font-family="${mono}" font-size="${size}" text-anchor="${anchor}" fill="${t.fg}"><tspan fill="${t.muted}">$ </tspan>${esc(command)}</text>`;

// The release, traced: 0.3.0 at the origin, each change it ships as a node,
// credited to the person who made it. Local coordinates on a 40-unit grid.
const origin = { x: 60, y: 200 };
const changes = [
  { x: 260, y: 40, file: '.mts and .cts', note: 'Source and tests, by @Numxhaux' },
  { x: 300, y: 120, file: 'Bun.env, Deno.env.get()', note: 'Env reads, by @Numxhaux' },
  { x: 300, y: 280, file: '.env.template + 2 more', note: 'Found without a flag, by @Numxhaux' },
  { x: 260, y: 360, file: 'Rule IDs', note: 'Documented, by @oladosuabayomi' },
];
const action = { x: 340, y: 200, file: 'GitHub Action', note: 'Runs 0.3.0 by default' };
const curve = p => `M${origin.x} ${origin.y}C${origin.x + 100} ${origin.y} ${p.x - 100} ${p.y} ${p.x} ${p.y}`;
const tag = (p, color, family = mono) => {
  const width = Math.max(p.file.length * 9.1, p.note.length * 7.5) + 28;
  return `<g transform="translate(${p.x + 18} ${p.y - 25})"><rect width="${width}" height="50" rx="7" fill="${t.card}" stroke="${t.cardLine}"/><rect width="3" height="50" rx="1.5" fill="${color}"/>` +
    text(14, 20, 15, t.fg, p.file, 500, '', family) + text(14, 38, 13.5, t.muted, p.note) + '</g>';
};
const graphic = (x, y, s) => {
  const nodes = [origin, action, ...changes];
  const hit = new Set(nodes.map(p => `${p.x},${p.y}`));
  let dots = '';
  for (let cy = 0; cy <= 400; cy += 40) for (let cx = 20; cx <= 500; cx += 40) if (!hit.has(`${cx},${cy}`)) dots += `<circle cx="${cx}" cy="${cy}" r="2.4"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g fill="${t.dot}">${dots}</g>` +
    changes.map(p => `<path d="${curve(p)}" stroke="${t.confirmed}" stroke-width="2.4" fill="none"/>`).join('') +
    `<path d="${curve(action)}" stroke="${t.action}" stroke-width="2.4" fill="none"/>` +
    changes.map(p => `<circle cx="${p.x}" cy="${p.y}" r="7.5" fill="${t.bg}" stroke="${t.confirmed}" stroke-width="2.8"/>`).join('') +
    `<circle cx="${action.x}" cy="${action.y}" r="7.5" fill="${t.bg}" stroke="${t.action}" stroke-width="2.8"/>` +
    `<circle cx="${origin.x}" cy="${origin.y}" r="12" fill="${t.fg}"/>` +
    text(origin.x - 8, origin.y + 34, 13, t.muted, 'Released', 400, 'text-anchor="end"') +
    text(origin.x - 8, origin.y + 53, 14.5, t.fg, '0.3.0', 600, 'text-anchor="end"', mono) +
    changes.map(p => tag(p, t.confirmed)).join('') + tag(action, t.action, sans) + '</g>';
};
const footer = (w, h, pad) => `<path d="M${pad} ${h - pad - 44}H${w - pad}" stroke="${t.rule}"/>` +
  text(pad, h - pad, 19, t.fg, 'github.com/xukobong/nodedots', 500) + prompt(w - pad, h - pad, 18, 'npx nodedots@latest check', 'end');

const card = (w, h) => {
  const pad = 72;
  return svg(w, h, `<rect width="${w}" height="${h}" fill="${t.bg}"/>` +
    graphic(w - pad - 608, Math.round((h - 400) / 2 - 22), 1) +
    lockup(pad + 2, pad + 26) +
    text(pad + 2, Math.round(h * .33), 22, t.muted, 'Pre-flight CLI', 500) +
    headline(pad, Math.round(h * .33) + 74, 66, ['nodedots', '0.3.0']) +
    text(pad + 2, Math.round(h * .33) + 74 + 70 + 56, 21, t.muted, 'Our first release with') +
    text(pad + 2, Math.round(h * .33) + 74 + 70 + 86, 21, t.muted, 'outside contributions.') +
    footer(w, h, pad));
};

const outputs = [['release-0.3.0-card', 1200, 675, card(1200, 675)], ['release-0.3.0-og', 1200, 630, card(1200, 630)]];
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ deviceScaleFactor: Number(process.env.SCALE || 2) });
  const fontDir = path.join(process.cwd(), 'node_modules', 'next', 'dist', 'next-devtools', 'server', 'font');
  const face = (family, file) => fs.existsSync(path.join(fontDir, file)) ? `@font-face{font-family:'${family}';font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, file)).toString('base64')}) format('woff2')}` : '';
  const fonts = face('Geist', 'geist-latin.woff2') + face('Geist Mono', 'geist-mono-latin.woff2');
  for (const [name, w, h, source] of outputs) {
    fs.writeFileSync(path.join(out, name + '.svg'), source + '\n');
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html><head><style>${fonts}</style></head><body style="margin:0">${source}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, name + '.png') });
  }
  await browser.close();
  console.log('Wrote', outputs.map(o => o[0]).join(', '));
})().catch(e => { console.error(e); process.exitCode = 1; });
