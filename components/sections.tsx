import type { ReactNode } from 'react';
import { postsFor } from '@/lib/posts';
import { hidePlaceholders, type Faq } from '@/lib/content';
import { isSet, site } from '@/lib/site';
import type { Service } from '@/lib/lead';
import { LeadForm } from './LeadForm';
import { VideoEmbed } from './VideoEmbed';
import { Placeholder } from './Placeholder';

export function SectionHead({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="ims-section-head">
      <span className="ff-pillar-label">{label}</span>
      <h2 className="display-font">{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/** Client logos plus short testimonials. */
export function ProofStrip({ testimonials = 2 }: { testimonials?: number }) {
  return (
    <section className="partners-band proof-strip" aria-label="Who we work with">
      <p className="eyebrow">Partners we build with</p>
      <div className="partner-logos">
        <span className="partner-logo partner-logo--mono"><img src="/assets/images/Partnerships/hereafter-logo.webp" alt="Hereafter" width={466} height={96} loading="lazy" /></span>
        <span className="partner-logo"><img src="/assets/images/Partnerships/growwings-logo.webp" alt="Growwings" width={250} height={96} loading="lazy" /></span>
        <Placeholder>[CLIENT_LOGOS]</Placeholder>
      </div>
      {!hidePlaceholders && (
        <div className="testimonials">
          {Array.from({ length: testimonials }, (_, i) => (
            <blockquote key={i} className="glass-panel"><Placeholder>[TESTIMONIAL: client quote, name, company]</Placeholder></blockquote>
          ))}
        </div>
      )}
    </section>
  );
}

export function FaqSection({ faqs, title, intro }: { faqs: Faq[]; title: ReactNode; intro?: string }) {
  return (
    <section className="faq" id="faq">
      <div className="faq-head">
        <p className="faq-label">Questions</p>
        <h2 className="display-font">{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <div className="faq-list">
        {faqs.map((f) => (
          <details className="faq-item" key={f.q}>
            <summary>{f.q}<i className="ph ph-plus" aria-hidden="true" /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactLinks() {
  return (
    <ul className="contact-links">
      <li><a href={site.whatsapp} target="_blank" rel="noopener"><i className="ph ph-whatsapp-logo" aria-hidden="true" />Chat on WhatsApp</a></li>
      <li><a href={site.phoneHref}><i className="ph ph-phone" aria-hidden="true" />{site.phone}</a></li>
      <li><a href={`mailto:${site.email}`}><i className="ph ph-envelope-simple" aria-hidden="true" />{site.email}</a></li>
    </ul>
  );
}

/** Closing block with the reusable form. */
export function LeadSection({ title, text, service, submitLabel }: { title: ReactNode; text: string; service?: Service; submitLabel?: string }) {
  return (
    <section className="lead-section" id="lead">
      <div>
        <h2 className="display-font">{title}</h2>
        <p>{text}</p>
        <ContactLinks />
      </div>
      <LeadForm service={service} submitLabel={submitLabel} />
    </section>
  );
}

const PROCESS = [
  ['Free audit', 'A 30-minute call. You show us how stock, orders and work move through your business today.', '30 minutes'],
  ['We map your workflow', 'You get a clear plan of what we would build, how long it takes and what it costs.', 'Before you commit'],
  ['We build and manage your system', 'Training for your team is included. We host it, maintain it and keep improving it.', 'Live in 4–10 weeks'],
];

export function HowWeWork() {
  return (
    <section className="process">
      <h2>Three steps to one live system</h2>
      <ol>{PROCESS.map(([title, text, when]) => <li key={title}><span>{when}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>
  );
}

/** Client type, problem, what we built, result. Screens and the call to action follow further down each page. */
export function CaseStudy({ title, client, problem, built, result }: { title: string; client: string; problem: string; built: string; result: ReactNode }) {
  return (
    <section className="ims-block">
      <SectionHead label="Case study" title={title} />
      <dl className="case-study glass-panel">
        <div><dt>Client type</dt><dd>{client}</dd></div>
        <div><dt>Problem</dt><dd>{problem}</dd></div>
        <div><dt>What we built</dt><dd>{built} <a href="#see-it-running">See the screens</a></dd></div>
        {result && <div><dt>Result</dt><dd>{result}</dd></div>}
      </dl>
    </section>
  );
}
/** null when hidden, so the case study drops the whole Result row. */
export const pendingResult = (text: string) => (hidePlaceholders ? null : <Placeholder>{text}</Placeholder>);

export function DemoVideo() {
  if (!isSet(site.demoVideoId) && hidePlaceholders) return null;
  return (
    <section className="ims-block" id="demo">
      <SectionHead label="Demo" title="Watch the system at work">A walkthrough of the inventory system we built for an EV battery manufacturer.</SectionHead>
      {isSet(site.demoVideoId)
        ? <VideoEmbed id={site.demoVideoId} title="EV battery manufacturer inventory system walkthrough" />
        : <div className="video-box"><Placeholder>{site.demoVideoId}</Placeholder></div>}
    </section>
  );
}

/** Give `service` (a page path) to add the newest articles about it in front. */
export function RelatedLinks({ title = 'Related reading', links: fixed, service }: { title?: string; links: [label: string, href: string, kind: string][]; service?: string }) {
  const links = [...(service ? postsFor(service) : []), ...fixed];
  return (
    <section className="ims-block">
      <h2 className="display-font related-title">{title}</h2>
      <div className="related-links">
        {links.map(([label, href, kind]) => (
          <a key={href} href={href} className="glass-panel"><small>{kind}</small><span>{label}</span><i className="ph ph-arrow-right" aria-hidden="true" /></a>
        ))}
      </div>
    </section>
  );
}

export const industryLinks: [string, string, string][] = [
  ['Inventory software for manufacturers', '/inventory-software-manufacturing', 'Industry'],
  ['Inventory software for traders and distributors', '/inventory-software-distribution', 'Industry'],
  ['Inventory software for jewellery businesses', '/inventory-software-jewellery', 'Industry'],
];
