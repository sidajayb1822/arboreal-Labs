import fs from 'node:fs';
import path from 'node:path';
import { card, findPost, posts, readingTime, renderPost, type Card } from './posts';
import { Fragment as ReactFragment, type ReactNode } from 'react';

// Page copy carried over from the original site lives in /content as HTML.
// "<!-- slot:name -->" marks where a React component is inserted.
const cache = new Map<string, string>();

/** Unfilled placeholders are hidden by default; SHOW_PLACEHOLDERS=1 shows them while editing. */
export const hidePlaceholders = process.env.SHOW_PLACEHOLDERS !== '1';

export function readContent(file: string): string {
  const hit = cache.get(file);
  if (hit && process.env.NODE_ENV === 'production') return hit;
  const post = file.startsWith('blog/') ? findPost(file.slice(5)) : undefined;
  let html = post ? renderPost(post, relatedTo(post.slug, post.category)) : fs.readFileSync(path.join(process.cwd(), 'content', `${file}.html`), 'utf8');
  if (hidePlaceholders) html = html.replace(/<p class="result-line" data-placeholder>.*?<\/p>/gs, '');
  cache.set(file, html);
  return html;
}

export function Content({ file, slots = {} }: { file: string; slots?: Record<string, ReactNode> }) {
  // split() with a capture group alternates: html, slot name, html, slot name, ...
  const html = file.startsWith('blog/') ? withFreshLinks(file.slice(5), readContent(file)) : readContent(file);
  const parts = html.split(/<!-- slot:([\w-]+) -->/);
  return parts.map((part, i) => {
    if (i % 2) {
      if (!(part in slots)) throw new Error(`content/${file}.html has a slot "${part}" that the page does not fill`);
      return <ReactFragment key={i}>{slots[part]}</ReactFragment>;
    }
    return part.trim() ? <div key={i} className="contents" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: part }} /> : null;
  });
}

const decode = (s: string) =>
  s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

export type Faq = { q: string; a: string };

/** Reads the FAQs already on a page, so the schema always matches what visitors see. */
export function faqsIn(file: string): Faq[] {
  return [...readContent(file).matchAll(/<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>/gs)].map((m) => ({ q: decode(m[1]), a: decode(m[2]) }));
}

export function postMeta(slug: string) {
  const html = readContent(`blog/${slug}`);
  return {
    headline: decode(html.match(/<h1[^>]*>(.*?)<\/h1>/s)![1]),
    date: html.match(/<time datetime="([^"]+)"/)![1],
    section: decode(html.match(/<span class="ff-pillar-label hero-fade">(.*?)<\/span>/s)![1]),
    published: posts.find((p) => p.slug === slug)?.date,
    byTeam: html.includes('By the Arboreal Labs team'),
  };
}

/** Every article, newest first: the original HTML ones and the ones in content/posts. */
export function blogCards(): Card[] {
  const originals = fs.readdirSync(path.join(process.cwd(), 'content/blog')).map((f) => {
    const slug = f.slice(0, -5), html = readContent(`blog/${slug}`), meta = postMeta(slug);
    return {
      slug, title: meta.headline, date: meta.date, label: meta.section, category: meta.section === 'Websites' ? 'websites' : 'custom-software',
      description: decode(html.match(/<p class="blog-lead hero-fade">(.*?)<\/p>/s)![1]), minutes: Number(html.match(/(\d+) min read/)![1]),
    };
  });
  const added = posts.map((p) => ({ slug: p.slug, title: p.title, description: p.description, date: p.date, category: p.category, label: p.category === 'websites' ? 'Websites' : 'Custom software', minutes: readingTime(p) }));
  return [...added, ...originals].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** The original articles have fixed "Keep reading" cards. Swap in current ones, so new articles get links from old pages too. */
export function withFreshLinks(slug: string, html: string): string {
  const category = postMeta(slug).section === 'Websites' ? 'websites' : 'custom-software';
  return html.replace(/(<div class="blog-grid blog-grid--related">)[\s\S]*?(<\/div>\s*<\/section>\s*)$/, (_, open, close) => open + relatedTo(slug, category).map((c) => card(c)).join('') + close);
}

const relatedTo = (slug: string, category: string) =>
  blogCards().filter((c) => c.slug !== slug).sort((a, b) => Number(b.category === category) - Number(a.category === category)).slice(0, 3);

/** The /blog list: the newest article is featured, and older ones wait behind a "Show more" button. */
const FIRST = 10;
export function BlogList() {
  const cards = blogCards();
  return (
    <>
      <section className="blog-grid" aria-label="Articles" dangerouslySetInnerHTML={{ __html: cards.map((c, i) => card(c, i === 0, i >= FIRST)).join('') }} />
      {cards.length > FIRST && <p className="blog-more"><button type="button" className="btn-secondary" data-blog-more>Show more articles</button></p>}
    </>
  );
}
