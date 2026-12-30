import type { ReactNode } from 'react';
import type { Service } from '@/lib/lead';
import { Schema } from '@/lib/schema';
import { ContactLinks, ProofStrip } from './sections';
import { LeadForm } from './LeadForm';

type Props = { path: string; title: ReactNode; subline: string; get: string[]; who: string[]; service?: Service; submitLabel: string; formTitle: string; children?: ReactNode };

export function LandingPage(p: Props) {
  return (
    <>
    <main className="container landing">
      <Schema path={p.path} service={p.path === '/free-workflow-audit' ? 'Workflow audit' : 'Website review'} />
      <section className="landing-hero">
        <div>
          <h1 className="page-title">{p.title}</h1>
          <p className="page-subline">{p.subline}</p>
        </div>
        <div id="lead"><h2 className="form-title">{p.formTitle}</h2><LeadForm service={p.service} submitLabel={p.submitLabel} /></div>
      </section>
      <section className="landing-lists">
        <div className="glass-panel"><h2>What you get</h2><ul>{p.get.map((x) => <li key={x}><i className="ph ph-check-circle" aria-hidden="true" />{x}</li>)}</ul></div>
        <div className="glass-panel"><h2>Who it&apos;s for</h2><ul>{p.who.map((x) => <li key={x}><i className="ph ph-user" aria-hidden="true" />{x}</li>)}</ul></div>
      </section>
      {p.children}
      <ProofStrip />
      <section className="landing-contact"><h2 className="display-font">Rather just talk?</h2><ContactLinks /></section>
    </main>
    {/* Ad visitors get this instead of the full footer (see AD in app/layout.tsx) */}
    <div className="landing-footer ad-only" role="contentinfo"><div className="container"><p>&copy; 2026 Arboreal Labs, Mumbai</p><p><a href="/privacy-policy">Privacy</a></p><p><a href="/terms">Terms</a></p></div></div>
    </>
  );
}
