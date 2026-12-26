'use client';
import { useEffect, useState } from 'react';

const KEY = 'al-cookie-ok';

/** Small fixed card: never blocks the page or moves content. */
export function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { setShow(!localStorage.getItem(KEY)); } catch { /* storage blocked: skip the notice */ } }, []);
  useEffect(() => { document.documentElement.classList.toggle('has-cookie-notice', show); }, [show]);
  if (!show) return null;
  const accept = () => { try { localStorage.setItem(KEY, '1'); } catch { /* fine */ } setShow(false); };
  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>We use cookies to measure visits and ads. <a href="/privacy-policy">Privacy</a></p>
      <button type="button" onClick={accept}>OK</button>
    </div>
  );
}
