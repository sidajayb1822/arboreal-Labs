import fs from 'node:fs';
import path from 'node:path';

// A blog post is one JSON file in content/posts. Its page, card, cover, share image, schema and sitemap entry all come from it.
// content/posts/README.md explains the format; scripts/check-posts.mjs enforces it before every build.
export type Block =
  | { p: string } | { h2: string } | { list: string[] } | { steps: string[] } | { tip: string } | { cta: true }
  | { flow: { label: string; title: string; before: string; after: string; start: string; hub: string; manual: string[]; wrong: string; system: string[]; caption: string } }
  | { compare: { label: string; title: string; a: string; b: string; rows: [name: string, a: number, b: number][]; caption: string } }
  | { calculator: { title: string; inputs: { id: string; label: string; value: number; unit: string }[]; outputs: { label: string; formula: string; unit: string }[]; note: string } }
  | { quiz: { title: string; items: string[]; results: { min: number; title: string; text: string }[] } };
export type Post = {
  slug: string; title: string; seoTitle: string; description: string; date: string; updated?: string; keyword: string; service: string; category: 'custom-software' | 'websites';
  cover: { headline: string; scene: string }; answer: string; blocks: Block[]; faqs: { q: string; a: string }[]; sources?: { title: string; url: string }[];
};

const dir = path.join(process.cwd(), 'content/posts');
export const posts: Post[] = fs.readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'topics.json')
  .map((f) => ({ ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), slug: f.slice(0, -5) }));
export const findPost = (slug: string) => posts.find((p) => p.slug === slug);

const LABEL = { 'custom-software': 'Custom software', websites: 'Websites' };
const esc = (s: string) => s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/"/g, '&quot;');
const anchor = (s: string) => s.toLowerCase().replace(/<[^>]+>|[^a-z0-9 ]/g, '').trim().replace(/ +/g, '-');
const longDate = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const li = (items: string[]) => items.map((x) => `<li>${x}</li>`).join('');
const head = (label: string, title: string, icon = '') => `<div class="bv-head"><span class="ff-pillar-label">${icon}${label}</span><div class="h4">${title}</div></div>`;
const TRY = '<i class="ph ph-hand-pointing"></i> ';

/** Formulas come from our own files, and check-posts.mjs allows only names, numbers, + - * / and brackets. */
const calculate = (formula: string, inputs: { id: string; value: number }[]) =>
  Math.ceil(Number(new Function(...inputs.map((i) => i.id), `return ${formula}`)(...inputs.map((i) => i.value))) - 1e-9);

function cta(post: Post, place: string) {
  const web = post.category === 'websites', from = `?from=blog-${post.slug}-${place}`;
  return `<aside class="blog-cta blog-cta--${place}">
    <span class="ff-pillar-label"><i class="ph ph-${web ? 'browsers' : 'squares-four'}"></i> ${LABEL[post.category]}</span>
    <h3>${web ? 'Get a website that brings in customers' : 'Get software built around how you work'}</h3>
    <p>${web ? 'Custom-designed, quick on every phone and set up to be found on Google and AI tools from day one.' : 'Tell us the process that slows your team down. We will show you what we would build, ready in 4 to 10 weeks.'}</p>
    <div class="blog-cta-actions">
      <a href="/${web ? 'free-website-teardown' : 'free-workflow-audit'}${from}" class="btn-primary magnetic">${web ? 'Get a free website teardown' : 'Book a free workflow audit'}</a>
      <a href="/${web ? 'websites' : 'projects'}" class="text-link">See ${web ? 'websites' : 'systems'} we have built <i class="ph ph-arrow-right"></i></a>
    </div></aside>`;
}

function block(b: Block, post: Post): string {
  if ('p' in b) return `<p>${b.p}</p>`;
  if ('h2' in b) return `<h2 id="${anchor(b.h2)}">${b.h2}</h2>`;
  if ('list' in b) return `<ul>${li(b.list)}</ul>`;
  if ('steps' in b) return `<ol>${li(b.steps)}</ol>`;
  if ('cta' in b) return cta(post, 'inline');
  if ('tip' in b) return `<aside class="blog-sprout"><span class="blog-sprout-bot" data-sprout-tip><img src="/assets/images/sprout/sprout.svg" alt="" width="352" height="452" loading="lazy"></span><div class="blog-sprout-say"><span class="blog-sprout-name">Sprout&rsquo;s tip</span><p>${b.tip}</p></div></aside>`;
  if ('flow' in b) {
    const f = b.flow, start = `<div class="bv-chip bv-chip--src"><i class="ph ph-envelope-simple"></i>${f.start}</div><span class="bv-pipe"></span>`;
    return `<figure class="bv bv-flow" data-bv>${head(f.label, f.title)}
      <div class="bv-flow-row bv-flow-row--manual"><span class="bv-flow-label">${f.before}</span><div class="bv-flow-line">${start}<ul class="bv-outs">${f.manual.map((x, i) => `<li style="--i:${i}"><i class="ph ph-keyboard"></i>${x}</li>`).join('')}<li style="--i:${f.manual.length}" class="is-error"><i class="ph ph-warning"></i>${f.wrong}</li></ul></div></div>
      <div class="bv-flow-row bv-flow-row--system"><span class="bv-flow-label">${f.after}</span><div class="bv-flow-line">${start}<div class="bv-chip bv-chip--hub"><i class="ph ph-tree-structure"></i>${f.hub}</div><span class="bv-pipe"></span><ul class="bv-outs">${f.system.map((x) => `<li><i class="ph ph-check"></i>${x}</li>`).join('')}</ul></div></div>
      <figcaption>${f.caption}</figcaption></figure>`;
  }
  if ('compare' in b) {
    const c = b.compare, rate = (kind: string, name: string, v: number) => `<span role="img" class="bv-rate is-${kind}" style="--v:${v}" aria-label="${esc(name)}: ${v} out of 5"></span>`;
    return `<figure class="bv bv-compare" data-bv>${head(c.label, c.title)}<div class="bv-compare-key"><span><i class="is-template"></i>${c.a}</span><span><i class="is-custom"></i>${c.b}</span></div>
      <dl class="bv-compare-rows">${c.rows.map(([n, x, y], i) => `<div style="--i:${i}"><dt>${n}</dt><dd>${rate('template', c.a, x)}${rate('custom', c.b, y)}</dd></div>`).join('')}</dl><figcaption>${c.caption}</figcaption></figure>`;
  }
  if ('calculator' in b) {
    const c = b.calculator;
    return `<div class="bv bv-calc" data-bv data-calc>${head('Calculator', c.title, TRY)}
      <div class="bv-calc-in">${c.inputs.map((i) => `<label><span>${i.label}</span><span class="bv-calc-field"><input type="number" inputmode="decimal" min="0" step="any" name="${i.id}" value="${i.value}"><small>${i.unit}</small></span></label>`).join('')}</div>
      <div class="bv-calc-out" aria-live="polite">${c.outputs.map((o) => `<p><span>${o.label}</span><b><span data-formula="${o.formula}">${calculate(o.formula, c.inputs).toLocaleString('en-IN')}</span> <small>${o.unit}</small></b></p>`).join('')}</div>
      <p class="bv-cap">${c.note}</p></div>`;
  }
  const q = b.quiz;
  return `<div class="bv bv-check" data-bv data-check>${head('Try it', q.title, TRY)}
    <ul class="bv-check-list">${q.items.map((x) => `<li><label><input type="checkbox"><span class="bv-box"><i class="ph ph-check"></i></span><span>${x}</span></label></li>`).join('')}</ul>
    <div class="bv-score"><span class="bv-meter" aria-hidden="true"><span></span></span><span class="bv-count"><b data-check-count>0</b> of ${q.items.length}</span></div>
    <div class="bv-results" aria-live="polite">${q.results.map((r) => `<p data-min="${r.min}"><b>${r.title}</b> ${r.text}</p>`).join('')}</div></div>`;
}

const cover = (slug: string, sizes: string, alt: string, extra: string) => {
  const base = findPost(slug) ? `/blog-cover/${slug}` : `/assets/images/blog/${slug}`;
  return `<picture><source type="image/webp" srcset="${base}-800.webp 800w, ${base}.webp 1600w" sizes="${sizes}"><img src="${base}.jpg" alt="${esc(alt)}" width="1600" height="840" ${extra} decoding="async"></picture>`;
};

export type Card = { slug: string; title: string; description: string; date: string; category: string; label: string; minutes: number };
const words = (html: string) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

/** Everything on the article page except the closing call to action, which the page adds. */
export function renderPost(post: Post, related: Card[]): string {
  const body = post.blocks.map((b) => block(b, post)).join('\n');
  const minutes = Math.max(2, Math.round(words(body) / 220)), label = LABEL[post.category], url = `https://arboreallabs.com/blog/${post.slug}`, share = encodeURIComponent(post.title);
  const toc = post.blocks.flatMap((b) => ('h2' in b ? [b.h2] : []));
  return `<div class="blog-crumbs" role="navigation" aria-label="Breadcrumb"><a href="/">Home</a><i class="ph ph-caret-right"></i><a href="/blog">Blog</a><i class="ph ph-caret-right"></i><span>${label}</span></div>
  <header class="blog-post-head"><span class="ff-pillar-label hero-fade">${label}</span><h1 class="blog-title hero-fade">${post.title}</h1><p class="blog-lead hero-fade">${post.description}</p>
    <div class="blog-meta hero-fade"><span><i class="ph ph-tree-structure"></i>By the Arboreal Labs team</span><span><i class="ph ph-calendar-blank"></i>${post.updated ? 'Updated ' : ''}<time datetime="${post.updated ?? post.date}">${longDate(post.updated ?? post.date)}</time></span><span><i class="ph ph-clock"></i>${minutes} min read</span></div></header>
  <figure class="blog-banner hero-fade">${cover(post.slug, '(max-width: 900px) 90vw, 1200px', `${post.title}: illustrated with Sprout, the Arboreal Labs guide`, 'fetchpriority="high"')}</figure>
  <div class="blog-layout"><article class="blog-article" data-sprout-progress>
    <section class="blog-answer" aria-label="Quick answer"><span class="ff-pillar-label"><i class="ph ph-lightning"></i> Quick answer</span><p>${post.answer}</p></section>
    <div class="blog-body">${body}</div>
    <section class="blog-faq" id="faq"><h2>Frequently asked questions</h2>${post.faqs.map((f) => `<details class="faq-item"><summary>${f.q}<i class="ph ph-plus"></i></summary><p>${f.a}</p></details>`).join('')}</section>
    ${post.sources?.length ? `<section class="blog-sources"><h2>Sources</h2><ul>${post.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${s.title}</a></li>`).join('')}</ul></section>` : ''}
    <p class="blog-note">Researched and drafted with the help of AI, and checked against our editorial rules. Spotted a mistake? <a href="/contact?from=blog-correction">Tell us</a> and we will fix it.</p>
    <div class="blog-share"><span>Share this article</span>
      <a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><i class="ph ph-linkedin-logo"></i></a>
      <a href="https://x.com/intent/post?url=${url}&amp;text=${share}" target="_blank" rel="noopener" aria-label="Share on X"><i class="ph ph-x-logo"></i></a>
      <a href="https://wa.me/?text=${share}%20${url}" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><i class="ph ph-whatsapp-logo"></i></a>
      <button type="button" data-copy-link aria-label="Copy link"><i class="ph ph-link"></i><span>Copy link</span></button></div>
  </article>
  <aside class="blog-side"><div class="blog-toc" role="navigation" aria-label="On this page"><span class="ff-pillar-label">On this page</span><ol>${toc.map((h) => `<li><a href="#${anchor(h)}">${h}</a></li>`).join('')}<li><a href="#faq">Frequently asked questions</a></li></ol></div>${cta(post, 'side')}</aside></div>
  <!-- slot:end-cta -->
  <section class="blog-related" aria-labelledby="related-title"><div class="blog-related-head"><h2 id="related-title" class="display-font">Keep <span class="span-red">reading</span></h2><a href="/blog" class="text-link">All articles <i class="ph ph-arrow-right"></i></a></div>
    <div class="blog-grid blog-grid--related">${related.map((c) => card(c)).join('')}</div></section>`;
}

/** Newest articles about a service, for the "Related reading" links on that service's page. */
export const postsFor = (service: string) => posts.filter((p) => p.service === service).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2)
  .map((p): [string, string, string] => [p.title, `/blog/${p.slug}`, 'Guide']);

export const readingTime = (post: Post) => Math.max(2, Math.round(words(post.blocks.map((b) => block(b, post)).join(' ')) / 220));

export function card(c: Card, feature = false, more = false): string {
  const h = feature ? 'h2' : 'h3';
  return `<article class="glass-card blog-card${feature ? ' blog-card--feature' : ''}${more ? ' is-later' : ''} scroll-reveal" data-category="${c.category}"><a href="/blog/${c.slug}" class="blog-card-link" aria-label="${esc(c.title)}"></a>
    <div class="blog-cover">${cover(c.slug, '(max-width: 900px) 90vw, 600px', '', feature ? 'fetchpriority="high"' : 'loading="lazy"')}</div>
    <div class="blog-card-body"><span class="ff-pillar-label">${c.label}</span><${h}>${c.title}</${h}><p>${c.description}</p>
      <div class="blog-meta"><span><i class="ph ph-calendar-blank"></i><time datetime="${c.date}">${longDate(c.date)}</time></span><span><i class="ph ph-clock"></i>${c.minutes} min read</span></div><span class="pf-link">Read the article <i class="ph ph-arrow-right"></i></span></div></article>`;
}
