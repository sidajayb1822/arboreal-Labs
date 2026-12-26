import { blogCards } from '@/lib/content';
import { site } from '@/lib/site';

// RSS feed, so readers and news tools pick up new articles by themselves.
export const dynamic = 'force-static';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function GET() {
  const items = blogCards().slice(0, 30).map((c) => `<item><title>${x(c.title)}</title><link>${site.url}/blog/${c.slug}</link><guid>${site.url}/blog/${c.slug}</guid><pubDate>${new Date(c.date).toUTCString()}</pubDate><description>${x(c.description)}</description></item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Arboreal Labs blog</title><link>${site.url}/blog</link><description>Plain-language guides for growing businesses.</description><language>en-in</language>${items.join('')}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
