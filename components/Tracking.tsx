'use client';
import { useEffect } from 'react';
import Script from 'next/script';
import { isSet, site } from '@/lib/site';
import { saveUtm, track } from '@/lib/tracking';

export function Tracking() {
  useEffect(() => {
    saveUtm();
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') || '';
      const page = location.pathname;
      if (href.startsWith('https://wa.me/919619941750')) track({ event: 'whatsapp_click', page }); // not blog "share" links
      else if (href.startsWith('tel:')) track({ event: 'phone_click', page });
      else if (href.startsWith('mailto:')) track({ event: 'email_click', page });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  if (!isSet(site.gtmId)) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}
    </Script>
  );
}
