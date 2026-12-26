import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { pages } from '@/lib/seo';

// Branded 1200x630 share image for every page, generated once at build time.
export const dynamic = 'force-static';
export const dynamicParams = false;
const fileFor = (p: string) => `${p === '/' ? 'home' : p.slice(1).replaceAll('/', '--')}.png`;
const shareable = Object.keys(pages).filter((p) => !p.startsWith('/blog/'));
export const generateStaticParams = () => shareable.map((p) => ({ name: fileFor(p) }));

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const page = shareable.find((p) => fileFor(p) === name)!;
  const logo = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), 'public/assets/images/Arboreal logo/Light whole logo.png')).toString('base64')}`;
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#11131A', color: '#F0F2F5', borderBottom: '14px solid #FF3B3B' }}>
      <img src={logo} width={264} height={108} alt="" />
      <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1000 }}>{pages[page][2]}</div>
      <div style={{ display: 'flex', fontSize: 28, color: '#AEB2B7' }}>Custom software and websites for growing businesses in India</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
