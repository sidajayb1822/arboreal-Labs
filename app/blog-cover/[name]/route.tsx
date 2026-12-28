import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { findPost, posts } from '@/lib/posts';

// Draws the cover of every article in content/posts at build time: headline, a scene, and Sprout.
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => posts.flatMap((p) => ['.jpg', '.webp', '-800.webp'].map((end) => ({ name: p.slug + end })));

const sproutFile = () => fs.readFileSync(path.join(process.cwd(), 'public/assets/images/sprout/sprout.svg'), 'utf8');
const logoFile = () => fs.readFileSync(path.join(process.cwd(), 'public/assets/images/Arboreal logo/Light whole logo.png'));
const fontFile = () => fs.readFileSync(path.join(process.cwd(), 'app/fonts/SpaceGrotesk-Bold.ttf'));
const R = '#FF3B3B', BOX = '#2A2E3B', LINE = '#3B4050', DIM = '#565B6B', INK = '#0D0E14';
const rect = (x: number, y: number, w: number, h: number, fill: string, more = 'rx="12"') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const hot = (x: number, y: number, w: number, h: number) => rect(x, y, w, h, 'rgba(255,59,59,.2)', `rx="14" stroke="${R}" stroke-width="5" stroke-dasharray="18 12"`);
const grid = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');

// Each scene fills an 880 x 530 panel and returns the point Sprout's wire connects to.
const scenes: Record<string, { art: string; at: [number, number] }> = {
  shelf: { at: [745, 265], art: grid(12, (i) => { const x = 45 + (i % 4) * 200, y = 40 + Math.floor(i / 4) * 170; return i === 7 ? hot(x, y, 185, 115) : rect(x, y + (i % 3) * 8, 185, 115 - (i % 3) * 8, BOX) + rect(x + 75, y + (i % 3) * 8, 34, 42, DIM, '') + rect(x + 18, y + 82, 78, 14, DIM, 'rx="7"'); }) + grid(3, (i) => rect(0, 158 + i * 170, 880, 16, LINE, '')) },
  messages: { at: [820, 395], art: grid(4, (i) => { const right = i % 2, x = right ? 330 : 50; return i === 3 ? hot(x, 350, 500, 90) : rect(x, 35 + i * 105, 500, 82, right ? '#3A2230' : BOX, 'rx="26"') + rect(x + 32, 62 + i * 105, 340 - i * 60, 12, DIM, 'rx="6"') + rect(x + 32, 86 + i * 105, 220, 12, DIM, 'rx="6"'); }) + rect(50, 466, 780, 40, BOX, 'rx="20"') },
  sheet: { at: [745, 263], art: rect(30, 30, 820, 54, LINE) + grid(24, (i) => { const x = 30 + (i % 4) * 207, y = 98 + Math.floor(i / 4) * 68; return i === 11 ? hot(x, y, 199, 58) : rect(x, y, 199, 58, BOX, 'rx="6"') + rect(x + 20, y + 23, 60 + ((i * 37) % 90), 12, DIM, 'rx="6"'); }) },
  browser: { at: [300, 405], art: rect(30, 30, 820, 470, BOX, 'rx="20"') + grid(3, (i) => `<circle cx="${70 + i * 32}" cy="62" r="9" fill="${i ? DIM : R}"/>`) + rect(190, 46, 440, 32, LINE, 'rx="16"') + rect(30, 94, 820, 4, LINE, '') + rect(75, 145, 390, 34, '#D0D4D9', 'rx="10"') + rect(75, 196, 300, 34, '#D0D4D9', 'rx="10"') + rect(75, 262, 340, 13, DIM, 'rx="6"') + rect(75, 288, 280, 13, DIM, 'rx="6"') + rect(75, 360, 250, 90, R, 'rx="45"') + rect(510, 145, 290, 305, LINE, 'rx="18"') + rect(545, 180, 220, 150, DIM, 'rx="12"') },
  board: { at: [745, 270], art: grid(4, (c) => rect(25 + c * 210, 30, 196, 470, '#171A24', 'rx="16"') + rect(45 + c * 210, 52, 96, 14, DIM, 'rx="7"') + grid([3, 2, 2, 3][c], (r) => c === 3 && r === 1 ? hot(41 + c * 210, 215, 164, 108) : rect(41 + c * 210, 90 + r * 125, 164, 108, BOX) + rect(59 + c * 210, 116 + r * 125, 104, 12, DIM, 'rx="6"') + rect(59 + c * 210, 142 + r * 125, 66, 12, DIM, 'rx="6"'))) },
  console: { at: [655, 432], art: rect(30, 30, 820, 50, LINE) + `<circle cx="62" cy="55" r="9" fill="${R}"/>` + rect(90, 48, 160, 14, DIM, 'rx="7"') + rect(30, 100, 395, 92, BOX, 'rx="14"') + rect(55, 122, 120, 12, DIM, 'rx="6"') + rect(55, 148, 190, 22, '#D0D4D9', 'rx="8"') + rect(455, 100, 395, 92, 'rgba(255,59,59,.16)', `rx="14" stroke="${R}" stroke-width="4"`) + rect(480, 122, 120, 12, DIM, 'rx="6"') + rect(480, 148, 150, 22, R, 'rx="8"') + `<path d="M790 128V164M774 150L790 166L806 150" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` + rect(30, 212, 820, 290, BOX, 'rx="16"') + grid(3, (i) => rect(60, 262 + i * 70, 760, 3, LINE, '')) + `<path d="M60 440L170 415L280 385L390 340L500 300L600 270L655 432L740 462L820 470V480H60Z" fill="rgba(208,212,217,.07)"/><path d="M60 440L170 415L280 385L390 340L500 300L600 270" fill="none" stroke="#D0D4D9" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><path d="M600 270L655 432L740 462L820 470" fill="none" stroke="${R}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>` + grid(6, (i) => rect(78 + i * 92, 470 - i * 4, 22, 12 + i * 4, DIM, 'rx="4"')) },
  chart: { at: [655, 330], art: grid(4, (i) => rect(60, 80 + i * 110, 770, 3, '#20242F', '')) + `<path d="M60 470H830" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/><path d="M60 330H830" stroke="${R}" stroke-width="5" stroke-dasharray="18 12"/><path d="M60 90L345 410V90L630 410V90L830 315" fill="none" stroke="#D0D4D9" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><circle cx="274" cy="330" r="15" fill="${INK}" stroke="${R}" stroke-width="9"/>` },
};

const art = (scene: string) => {
  const s = scenes[scene], x = s.at[0] + 75, y = s.at[1] + 262;
  const sprout = sproutFile().replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[^>]*>|<\/svg>/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="840" viewBox="0 0 1600 840">
    <defs><radialGradient id="p" cx="82%" cy="8%" r="60%"><stop offset="0" stop-color="#5B0FB8" stop-opacity=".55"/><stop offset="1" stop-color="#11131A" stop-opacity="0"/></radialGradient>
    <radialGradient id="r" cx="48%" cy="72%" r="55%"><stop offset="0" stop-color="${R}" stop-opacity=".2"/><stop offset="1" stop-color="#11131A" stop-opacity="0"/></radialGradient>
    <pattern id="d" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.6" fill="#F0F2F5" fill-opacity=".08"/></pattern></defs>
    <rect width="1600" height="840" fill="#11131A"/><rect width="1600" height="840" fill="url(#p)"/><rect width="1600" height="840" fill="url(#r)"/><rect width="1600" height="840" fill="url(#d)"/>
    <rect x="75" y="262" width="880" height="530" rx="24" fill="${INK}" stroke="${LINE}" stroke-width="4"/><g transform="translate(75 262)">${s.art}</g>
    <path d="M${x} ${y}H1035V338H1264" fill="none" stroke="${R}" stroke-width="10" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="15" fill="${INK}" stroke="${R}" stroke-width="9"/>
    <g transform="translate(1056.700 212) scale(1.090)">${sprout}</g></svg>`;
};

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const post = findPost(name.replace(/(-800)?\.\w+$/, ''))!;
  const words = post.cover.headline.toUpperCase().split(/(\*[^*]+\*)/).filter(Boolean);
  const uri = (type: string, data: Buffer | string) => `data:image/${type};base64,${Buffer.from(data).toString('base64')}`;
  const png = await new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', fontFamily: 'Space Grotesk', color: '#F0F2F5' }}>
      <img src={uri('svg+xml', art(post.cover.scene))} width={1600} height={840} alt="" style={{ position: 'absolute', top: 0, left: 0 }} />
      <img src={uri('png', logoFile())} width={156} height={64} alt="" style={{ position: 'absolute', top: 30, left: 40 }} />
      <div style={{ position: 'absolute', top: 112, left: 0, width: 1600, display: 'flex', justifyContent: 'center', fontSize: post.cover.headline.length > 20 ? 92 : 108, letterSpacing: -2, whiteSpace: 'pre' }}>
        {words.map((w, i) => <span key={i} style={{ color: w[0] === '*' ? R : '#F0F2F5' }}>{w.replace(/\*/g, '')}</span>)}
      </div>
    </div>,
    { width: 1600, height: 840, fonts: [{ name: 'Space Grotesk', data: fontFile(), weight: 700 }] },
  ).arrayBuffer();
  const img = sharp(Buffer.from(png)), jpg = name.endsWith('.jpg');
  const out = await (jpg ? img.flatten({ background: '#11131A' }).jpeg({ quality: 82, mozjpeg: true }) : (name.endsWith('-800.webp') ? img.resize(800) : img).webp({ quality: 82 })).toBuffer();
  return new Response(new Uint8Array(out), { headers: { 'Content-Type': jpg ? 'image/jpeg' : 'image/webp' } });
}
