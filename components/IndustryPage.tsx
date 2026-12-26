import type { ReactNode } from 'react';
import type { Faq } from '@/lib/content';
import { AUDIT } from '@/lib/site';
import { Schema } from '@/lib/schema';
import { FaqSection, LeadSection, ProofStrip, RelatedLinks, SectionHead, industryLinks } from './sections';

export type Industry = {
  path: string; tagline: string; h1: ReactNode; intro: string; service: string;
  pains: string[]; solutions: [icon: string, pain: string, answer: string][];
  proof: { title: string; text: string; href: string; cta: string; result?: ReactNode; image: string; alt: string; width: number; height: number };
  faqs: Faq[]; reading: [string, string, string][]; closing: string;
};

export function IndustryPage(p: Industry) {
  return (
    <main className="page-header container ims-page">
      <Schema path={p.path} service={p.service} faqs={p.faqs} />
      <header className="industry-hero">
        <p className="tagline">{p.tagline}</p>
        <h1 className="page-title">{p.h1}</h1>
        <p className="page-subline">{p.intro}</p>
        <div className="ims-actions">
          <a href={`${AUDIT}?from=${p.path.slice(1)}`} className="btn-primary magnetic">Book a free workflow audit</a>
          <a href="#how-it-helps" className="text-link">See how it helps <i className="ph ph-arrow-down" aria-hidden="true" /></a>
        </div>
      </header>
      <section className="ims-block">
        <SectionHead label="Sound familiar?" title="Where the day goes wrong" />
        <ul className="pain-list">{p.pains.map((x) => <li key={x} className="glass-panel"><i className="ph ph-x-circle" aria-hidden="true" />{x}</li>)}</ul>
      </section>
      <section className="ims-block" id="how-it-helps">
        <SectionHead label="How it helps" title="What the system does about it">We start from the modules we have already built, then shape them around how you work.</SectionHead>
        <div className="grid grid-pairs">
          {p.solutions.map(([icon, title, text]) => (
            <div className="glass-card" key={title}><h3><i className={`ph ph-${icon}`} aria-hidden="true" /> {title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>
      <section className="ims-block">
        <SectionHead label="Proof" title={p.proof.title} />
        <div className="industry-proof">
          <img src={p.proof.image} alt={p.proof.alt} width={p.proof.width} height={p.proof.height} loading="lazy" />
          <div>
            <p>{p.proof.text}</p>
            {p.proof.result && <p>{p.proof.result}</p>}
            <a href={p.proof.href} className="text-link">{p.proof.cta} <i className="ph ph-arrow-right" aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <ProofStrip testimonials={1} />
      <FaqSection faqs={p.faqs} title={<>Your questions, <span className="span-red">answered</span></>} />
      <RelatedLinks title="Keep exploring" service={p.path} links={[...p.reading, ...industryLinks.filter(([, href]) => href !== p.path)]} />
      <LeadSection title={p.closing} text="Book a free 30-minute workflow audit. We will show you what a system built around your process would look like." service="Inventory system" />
    </main>
  );
}
