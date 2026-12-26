import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { isSet, site } from '@/lib/site';
import { Tracking } from '@/components/Tracking';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CookieNotice } from '@/components/CookieNotice';
import { LegacyScripts } from '@/components/LegacyScripts';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });

export const metadata: Metadata = { metadataBase: new URL(site.url) };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Runs before paint, so the theme never flashes. The site follows the visitor's device, live, until they use the footer switch; then their choice is kept.
const THEME = "(function(){var m=window.matchMedia('(prefers-color-scheme: light)');function s(){var t=null;try{t=localStorage.getItem('al-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=m.matches?'light':'dark';document.documentElement.setAttribute('data-theme',t)}s();if(m.addEventListener)m.addEventListener('change',s)})();";

// Also before paint: campaign tags must be saved even if the visitor clicks away at once. Same key and shape as lib/tracking.ts.
const UTM = "(function(){try{var q=new URLSearchParams(location.search),k=['utm_source','utm_medium','utm_campaign'];if(k.some(function(n){return q.get(n)})){var o={};k.forEach(function(n){o[n]=(q.get(n)||'').slice(0,200)});sessionStorage.setItem('al-utm',JSON.stringify(o));}}catch(e){}})();";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME + UTM }} /></head>
      <body suppressHydrationWarning>
        {isSet(site.gtmId) && (
          <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} title="Google Tag Manager" /></noscript>
        )}
        {children}
        <aside aria-label="Quick contact"><WhatsAppButton /></aside>
        <CookieNotice />
        <Tracking />
        <LegacyScripts />
      </body>
    </html>
  );
}
