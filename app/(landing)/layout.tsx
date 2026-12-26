import type { ReactNode } from 'react';

// Ad landing pages: logo only, no menu, so there is one thing to do.
export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="container landing-header"><a href="/"><img src="/assets/images/Arboreal logo/logo-on-dark.webp" alt="Arboreal Labs" width={472} height={144} /></a></header>
      {children}
      <div className="landing-footer" role="contentinfo"><div className="container"><p>&copy; 2026 Arboreal Labs, Mumbai</p><p><a href="/privacy-policy">Privacy</a></p><p><a href="/terms">Terms</a></p></div></div>
    </>
  );
}
