// Checks a running copy of the site: every URL, title, description, H1, canonical, schema, alt text, internal link and image.
// Usage: npm run build && npm start   then, in another terminal:   npm run check   (or: npm run check -- https://arboreallabs.com)
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://arboreallabs.com';
const OLD = `/ /custom-solutions /website-solutions /projects /websites /inventory-management /sales-pipeline-crm /deal-pipeline-platform /precision-variance /blog /contact /privacy-policy /terms /client-engagement
${'aarin-redij aquila-learning arboreal-labs audio-arcade earlyseed-ventures growwings gym-demo hereafter hotel-ashray intsys-technologies iris-speciality prasan-solutions prologue shaayaree siddhants-world smayaa spirits-demo webber-electrocorp'.split(' ').map((s) => '/websites/' + s).join(' ')}
${'ai-competitive-advantage custom-software-vs-off-the-shelf get-your-business-recommended-by-chatgpt how-long-does-custom-software-take how-to-manage-inventory signs-you-have-outgrown-spreadsheets template-vs-custom-website website-that-brings-in-leads'.split(' ').map((s) => '/blog/' + s).join(' ')}`.split(/\s+/);
const NEW = '/inventory-software-jewellery /inventory-software-distribution /inventory-software-manufacturing /free-workflow-audit /free-website-teardown /thank-you'.split(' ');
// Articles added in content/posts are found through the sitemap
for (const m of (await (await fetch(`${base}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)) { const p = m[1].replace(SITE, '') || '/'; if (p.startsWith('/blog/') && !OLD.includes(p)) NEW.push(p); }
const NOINDEX = ['/thank-you', '/client-engagement'];
const LONG_OK = { '/': 'home title and description are the exact text from the brief' };

const problems = [], notes = [];
const bad = (p, m) => problems.push(`${p}: ${m}`);
const decode = (s = '') => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const titles = new Map(), descs = new Map(), links = new Map(), assets = new Set();

await Promise.all([...OLD, ...NEW].map(async (p) => {
  const res = await fetch(base + p, { redirect: 'manual' });
  if (res.status !== 200) return bad(p, `HTTP ${res.status}`);
  const html = await res.text();
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1]), desc = decode(html.match(/<meta name="description" content="(.*?)"/s)?.[1]);
  if (titles.has(title)) bad(p, `same title as ${titles.get(title)}`); titles.set(title, p);
  if (descs.has(desc)) bad(p, `same description as ${descs.get(desc)}`); descs.set(desc, p);
  if (!title || !desc) bad(p, 'missing title or description');
  if (title.length > 60 || desc.length > 155) (LONG_OK[p] ? notes : problems).push(`${p}: title ${title.length}, description ${desc.length} characters${LONG_OK[p] ? ` (${LONG_OK[p]})` : ''}`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) bad(p, `${h1} H1 tags`);
  if (html.match(/<link rel="canonical" href="(.*?)"/)?.[1].replace(/\/$/, '') !== (SITE + p).replace(/\/$/, '')) bad(p, 'wrong canonical');
  for (const tag of ['og:image', 'og:title', 'twitter:card']) if (!html.includes(`"${tag}"`)) bad(p, `missing ${tag}`);
  assets.add(html.match(/property="og:image" content="(.*?)"/)?.[1].replace(SITE, ''));
  if (html.includes('noindex') !== NOINDEX.includes(p)) bad(p, 'unexpected index setting');
  const types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { types.push(...JSON.parse(m[1])['@graph'].flatMap((n) => n['@type'])); } catch { bad(p, 'schema is not valid JSON'); }
  if (!types.includes('Organization')) bad(p, 'no Organization schema');
  if (p !== '/' && !types.includes('BreadcrumbList')) bad(p, 'no breadcrumb schema');
  if (['/', '/contact'].includes(p) && !types.includes('LocalBusiness')) bad(p, 'no LocalBusiness schema');
  if (p.startsWith('/blog/') && !types.includes('Article')) bad(p, 'no Article schema');
  if (/<details/.test(html) && !types.includes('FAQPage')) bad(p, 'has FAQs but no FAQPage schema');
  if (/^\/(custom|website)-solutions$|-crm$|-platform$|-variance$|inventory-/.test(p) && !p.startsWith('/blog') && !types.includes('Service')) bad(p, 'no Service schema');
  if (!html.includes('class="wa-float"')) bad(p, 'no WhatsApp button');
  const dom = html.replace(/<script.*?<\/script>/gs, '');
  for (const m of dom.matchAll(/<img\b[^>]*>/g)) { if (!/\balt="/.test(m[0])) bad(p, `image without alt: ${m[0].slice(0, 80)}`); assets.add(decode(m[0].match(/\bsrc="([^"]+)"/)?.[1])); }
  for (const m of dom.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) links.set(m[1], p);
  const ids = new Set([...dom.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of dom.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) bad(p, `link to missing #${m[1]}`);
}));

const local = [...new Set([...links.keys(), ...assets])].filter((u) => u?.startsWith('/'));
await Promise.all(local.map(async (u) => { const r = await fetch(base + encodeURI(decodeURI(u))); if (!r.ok) bad(links.get(u) || 'asset', `broken: ${u} (${r.status})`); await r.arrayBuffer(); }));

const map = await (await fetch(`${base}/sitemap.xml`)).text();
const inMap = new Set([...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(SITE, '').replace(/^$/, '/')));
for (const p of [...OLD, ...NEW]) if (inMap.has(p) === NOINDEX.includes(p)) bad('/sitemap.xml', `${NOINDEX.includes(p) ? 'should not list' : 'is missing'} ${p}`);
if (!(await (await fetch(`${base}/robots.txt`)).text()).includes('sitemap.xml')) bad('/robots.txt', 'no sitemap line');
const html308 = await fetch(`${base}/contact.html`, { redirect: 'manual' }); if (html308.status !== 308) bad('/contact.html', `expected 308, got ${html308.status}`);
const missing = await fetch(`${base}/no-such-page`); if (missing.status !== 404) bad('/no-such-page', `expected 404, got ${missing.status}`);

console.log(`Checked ${OLD.length} existing URLs, ${NEW.length} new URLs, ${local.length} internal links and images, ${inMap.size} sitemap entries.`);
notes.forEach((n) => console.log('note  ' + n));
problems.sort().forEach((n) => console.log('FAIL  ' + n));
console.log(problems.length ? `${problems.length} problem(s).` : 'All checks passed.');
process.exit(problems.length ? 1 : 0);
