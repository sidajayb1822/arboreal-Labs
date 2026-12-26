'use client';
import { useEffect, useState } from 'react';
import { AUDIT } from '@/lib/site';

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const close = () => setOpen(false);
  return (
    <nav aria-label="Main">
      <div className="logo">
        <a href="/"><img src="/assets/images/Arboreal logo/logo-on-dark.webp" alt="Arboreal Labs" width={472} height={144} className="nav-logo" /></a>
      </div>
      <button type="button" className={`hamburger-btn ${open ? 'active' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <div id="nav-links" className={`nav-links ${open ? 'active' : ''}`} onClick={(e) => { if ((e.target as HTMLElement).closest('a')) close(); }}>
        <a href="/custom-solutions">Custom systems</a>
        <a href="/website-solutions">Websites</a>
        <div className="nav-drop">
          <button type="button" className="nav-drop-toggle" aria-haspopup="true">Projects <i className="ph ph-caret-down" aria-hidden="true" /></button>
          <div className="nav-drop-menu">
            <a href="/projects"><i className="ph ph-squares-four" aria-hidden="true" /><span><b>Custom software</b><small>Systems we&apos;ve built for real businesses</small></span></a>
            <a href="/websites"><i className="ph ph-browsers" aria-hidden="true" /><span><b>Websites</b><small>Live sites, concepts and sites we manage</small></span></a>
          </div>
        </div>
        <a href="/blog">Blog</a>
        <a href="/contact">Contact</a>
        <a href={`${AUDIT}?from=nav`} className="btn-primary magnetic">Book a free audit</a>
      </div>
    </nav>
  );
}
