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

// Also before paint, on the two free-review pages only: visitors who arrive from an ad see the logo-only version
// (no menu, Sprout or opening screen). Ad = a click ID the ad platforms add (Google, Meta, Microsoft, TikTok, LinkedIn),
// a paid utm_medium, or ?from=ad. It holds for the visit, so a refresh stays the same; any other ?from= (our own links) or a non-paid campaign tag clears it.
const AD = "(function(){var p=location.pathname.replace(/\\/$/,'');if(p!=='/free-workflow-audit'&&p!=='/free-website-teardown')return;var q=new URLSearchParams(location.search),k='al-ad'+p,f=q.get('from'),on=['gclid','gbraid','wbraid','fbclid','msclkid','ttclid','li_fat_id'].some(function(n){return q.has(n)})||/^(cpc|ppc|paid|paidsocial|paid_social|paid-social|display|ad|ads)$/i.test(q.get('utm_medium')||'')||f==='ad';try{if(on)sessionStorage.setItem(k,'1');else if(f||q.get('utm_medium'))sessionStorage.removeItem(k);else on=sessionStorage.getItem(k)==='1'}catch(e){}if(on)document.documentElement.setAttribute('data-ad','1')})();";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME + UTM + AD }} /></head>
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
