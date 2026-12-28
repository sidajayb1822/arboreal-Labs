// Tests every article in content/posts against the writer's guide (content/posts/README.md). Runs before each build.
import fs from 'node:fs';
const DIR = 'content/posts', problems = [];
const read = (f) => fs.readFileSync(f, 'utf8');
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ');
const count = (s) => plain(s).split(/\s+/).filter(Boolean).length;
const old = fs.readdirSync('content/blog').map((f) => f.slice(0, -5));
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && f !== 'topics.json');
const slugs = [...old, ...files.map((f) => f.slice(0, -5))];
const rows = [...read('lib/seo.ts').matchAll(/^\s+'(\/[^']*)': \[(?:'((?:[^'\\]|\\.)*)'|"([^"]*)"), (?:'((?:[^'\\]|\\.)*)'|"([^"]*)")/gm)];
const pages = new Set([...rows.map((m) => m[1]), ...slugs.map((s) => `/blog/${s}`)]);
const SERVICES = ['/custom-solutions', '/website-solutions', '/inventory-management', '/sales-pipeline-crm', '/deal-pipeline-platform', '/precision-variance', '/inventory-software-jewellery', '/inventory-software-distribution', '/inventory-software-manufacturing'];
const keywords = new Map();
const stem = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w && !['a', 'an', 'the', 'to', 'for', 'of', 'in', 'and', 'how', 'your', 'is', 'what'].includes(w)).map((w) => w.replace(/(ies|es|s)$/, ''));
const has = (text, key) => { const t = new Set(stem(plain(text ?? ''))); return stem(key).every((w) => t.has(w)); };
const titles = new Set(rows.map((m) => m[2] ?? m[3])), descriptions = new Set(rows.map((m) => m[4] ?? m[5]));
const SCENES = ['shelf', 'messages', 'sheet', 'browser', 'board', 'chart', 'console'];
const BLOCKS = ['p', 'h2', 'list', 'steps', 'tip', 'cta', 'flow', 'compare', 'calculator', 'quiz'];
const FILLER = /fast-paced|\bunlock|seamless|game.?chang|\bdelve|\bleverag|cutting-edge|in today's (world|digital)|look no further|revolutioni[sz]/i;
const CLAIMS = /\b(one|some|many|most|several) of our (clients|customers)|our (client|customer)s? (saw|saved|cut|grew|increased|reduced|doubled|told|said)|we (helped|worked with) (a|an|one)\b|(studies|research|surveys?) (show|shows|say|says|prove|suggest)/i;
const FACT = /\d\s?(%|per ?cent)|₹|\bRs\.? ?\d|\d\s?(lakh|crore|million|billion)/i;
const MARKET = /4 to 10 weeks/g;
const today = new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10); // India

try { JSON.parse(read(`${DIR}/topics.json`)); } catch (e) { problems.push(`topics.json: ${e.message}`); }

for (const f of files) {
  const slug = f.slice(0, -5), bad = (m) => problems.push(`${f}: ${m}`);
  try {
    const p = JSON.parse(read(`${DIR}/${f}`));
    const len = (k, min, max) => { const n = p[k]?.length ?? 0; if (n < min || n > max) bad(`${k} is ${n} characters, needs ${min} to ${max}`); };
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) bad('file name must be lowercase words joined by hyphens');
    if (old.includes(slug)) bad('this address is already used in content/blog');
    len('title', 20, 75); len('seoTitle', 20, 60); len('description', 110, 155);
    if (titles.has(p.seoTitle)) bad('seoTitle is already used'); titles.add(p.seoTitle);
    if (descriptions.has(p.description)) bad('description is already used'); descriptions.add(p.description);
    if (!/^\d{4}-\d\d-\d\d$/.test(p.date) || Number.isNaN(Date.parse(p.date))) bad('date must be YYYY-MM-DD');
    else if (p.date > today) bad(`date ${p.date} is in the future`);
    if (p.updated && (!/^\d{4}-\d\d-\d\d$/.test(p.updated) || p.updated <= p.date || p.updated > today)) bad('updated must be after date and not in the future');
    if (!p.keyword || !stem(p.keyword).length) bad('needs a keyword');
    else {
      const id = stem(p.keyword).sort().join(' ');
      if (keywords.has(id)) bad(`same keyword as ${keywords.get(id)}: improve that article instead`); keywords.set(id, f);
      for (const [where, text] of [['title', p.title], ['seoTitle', p.seoTitle], ['description', p.description], ['answer', p.answer], ['a heading', p.blocks.filter((b) => b.h2 && has(b.h2, p.keyword)).map((b) => b.h2)[0]]]) if (!has(text, p.keyword)) bad(`keyword "${p.keyword}" is missing from ${where}`);
    }
    if (!SERVICES.includes(p.service)) bad('service must be one of our service pages');
    if (!['custom-software', 'websites'].includes(p.category)) bad('unknown category');
    if (!SCENES.includes(p.cover?.scene)) bad(`cover scene must be one of ${SCENES.join(', ')}`);
    const cover = p.cover?.headline ?? '';
    if (cover.replace(/\*/g, '').length > 24 || (cover.match(/\*/g) || []).length !== 2) bad('cover headline needs up to 24 characters and one *highlighted* part');
    const answer = count(p.answer ?? ''); if (answer < 35 || answer > 70) bad(`answer is ${answer} words, needs 35 to 70`);

    const of = (t) => p.blocks.filter((b) => t in b);
    for (const b of p.blocks) if (Object.keys(b).length !== 1 || !BLOCKS.includes(Object.keys(b)[0])) bad(`unknown block ${JSON.stringify(b).slice(0, 60)}`);
    const h2 = of('h2').length; if (h2 < 4 || h2 > 9) bad(`${h2} headings, needs 4 to 9`);
    if (new Set(of('h2').map((b) => b.h2.toLowerCase())).size !== h2) bad('two headings are the same');
    if (of('tip').length !== 1) bad('needs exactly one tip'); if (of('cta').length !== 1) bad('needs exactly one cta');
    if (!of('calculator').length && !of('quiz').length) bad('needs a calculator or a quiz');
    if (!of('flow').length && !of('compare').length) bad('needs a flow or compare picture');
    for (const { calculator: c } of of('calculator')) {
      const ids = c.inputs.map((i) => i.id);
      if (ids.some((i) => !/^[a-z]+$/.test(i))) bad('calculator ids must be lowercase letters');
      for (const o of c.outputs) {
        if (!/^[a-z0-9.+\-*/()]+$/.test(o.formula) || (o.formula.match(/[a-z]+/g) || []).some((n) => !ids.includes(n)) || /(^|[(+\-*/])-/.test(o.formula)) { bad(`calculator formula not allowed: ${o.formula}`); continue; }
        const v = new Function(...ids, `return ${o.formula}`)(...c.inputs.map((i) => i.value));
        if (!Number.isFinite(v) || v < 0) bad(`calculator "${o.label}" starts at ${v}`);
      }
    }
    for (const { quiz: q } of of('quiz')) if (q.results[0].min !== 0 || q.results.at(-1).min > q.items.length) bad('quiz results must start at 0 and be reachable');
    for (const { compare: c } of of('compare')) if (c.rows.some((r) => r.length !== 3 || [r[1], r[2]].some((n) => !(n >= 0 && n <= 5)))) bad('compare rows need two scores from 0 to 5');
    if (!(p.faqs?.length >= 3 && p.faqs.length <= 6)) bad('needs 3 to 6 faqs');

    // Every piece of text in the article, one string per paragraph or list item
    const texts = []; (function walk(v, k) { if (typeof v === 'string') { if (!['formula', 'id', 'url', 'scene', 'date', 'category'].includes(k)) texts.push(v); } else if (v && typeof v === 'object') Object.entries(v).forEach(([key, x]) => walk(x, Array.isArray(v) ? k : key)); })(p);
    const body = p.blocks.flatMap((b) => ('p' in b ? [b.p] : 'list' in b ? b.list : 'steps' in b ? b.steps : 'tip' in b ? [b.tip] : []));
    const all = p.blocks.map((b) => { const t = []; (function w(v) { typeof v === 'string' ? t.push(v) : v && typeof v === 'object' && Object.values(v).forEach(w); })(b); return t.join(' '); }).join(' ');
    const n = count(all); if (n < 800 || n > 1800) bad(`${n} words, needs 800 to 1,800`);
    const sentences = body.map(plain).join(' ').split(/[.!?:]+\s/).filter((s) => count(s) > 1), avg = sentences.reduce((a, s) => a + count(s), 0) / sentences.length;
    if (avg > 20) bad(`sentences average ${avg.toFixed(1)} words, needs 20 or fewer`);

    const hrefs = [], sources = new Set((p.sources ?? []).map((s) => s.url));
    for (const t of texts) {
      const show = `"${plain(t).slice(0, 70)}"`;
      if (/[—–]/.test(t)) bad(`long dash in ${show}`);
      if (FILLER.test(t)) bad(`filler phrase "${t.match(FILLER)[0]}" in ${show}`);
      if (CLAIMS.test(t)) bad(`claim that cannot be checked "${t.match(CLAIMS)[0]}" in ${show}`);
      if (/PLACEHOLDER|TODO|lorem|\[[A-Z_]{3,}/.test(t)) bad(`unfinished text in ${show}`);
      if (/<(?!\/?(strong|em)>|a href="[^"<>]+">|\/a>)/.test(t)) bad(`HTML that is not allowed in ${show}`);
      for (const tag of ['strong', 'em', 'a']) if ((t.match(new RegExp(`<${tag}[ >]`, 'g')) || []).length !== (t.match(new RegExp(`</${tag}>`, 'g')) || []).length) bad(`unclosed <${tag}> in ${show}`);
      const links = [...t.matchAll(/href="([^"]+)"/g)].map((m) => m[1]); hrefs.push(...links);
      if (FACT.test(plain(t)) && !links.some((l) => l.startsWith('https://'))) bad(`figure without a source link in the same paragraph: ${show}`);
      if (/\b\d+ (to \d+ )?(days|weeks|months)\b/.test(t) && /\bwe (build|deliver|launch|can build)/i.test(t) && !MARKET.test(t)) bad(`only "4 to 10 weeks" may be promised: ${show}`);
      MARKET.lastIndex = 0;
    }
    for (const h of hrefs) {
      if (h.startsWith('/')) { if (!pages.has(h.split(/[?#]/)[0])) bad(`link to a page that does not exist: ${h}`); }
      else if (!h.startsWith('https://')) bad(`links must start with / or https://: ${h}`);
      else if (!sources.has(h)) bad(`outside link missing from sources: ${h}`);
    }
    const own = new Set(hrefs.filter((h) => h.startsWith('/')).map((h) => h.split(/[?#]/)[0]));
    if (own.size < 2) bad('needs links to at least two of our pages'); if (!own.has(p.service)) bad(`needs a link to its service page ${p.service}`); if (![...own].some((h) => h.startsWith('/blog/'))) bad('needs a link to another article');
    for (const u of sources) if (!u?.startsWith('https://') || !hrefs.includes(u)) bad(`source is not linked in the text: ${u}`);
  } catch (e) { bad(`could not be read: ${e.message}`); }
}
problems.forEach((m) => console.log('FAIL  ' + m));
console.log(problems.length ? `${problems.length} problem(s) in content/posts.` : `${files.length} article(s) in content/posts pass every check.`);
process.exit(problems.length ? 1 : 0);
