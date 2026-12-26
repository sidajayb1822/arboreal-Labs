import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { AUDIT } from '@/lib/site';
import { HowWeWork, LeadSection, ProofStrip } from '@/components/sections';
import { LiveDesk } from '@/components/LiveDesk';
import { LivingTree } from '@/components/LivingTree';
import { IndustryArt } from '@/components/IndustryArt';

export const metadata = metadataFor('/');

const HELP = [
  ['factory', 'Manufacturers', 'Parts, production and dispatch in one live system.', '/inventory-software-manufacturing'],
  ['crates', 'Traders & distributors', 'Know what is in stock, what is promised and where it is.', '/inventory-software-distribution'],
  ['gem', 'Jewellery businesses', 'Track metal and stones, and check every quote.', '/inventory-software-jewellery'],
  ['board', 'Service & consulting firms', 'Deals, client projects and tasks on one shared board.', '/deal-pipeline-platform'],
] as const;

const WORK = [
  ['Inventory management for an EV battery manufacturer', 'Orders, stock, production planning, purchasing and dispatch in one place.', '/inventory-management', '/assets/images/IMS - Yaha/ims-warehouse.webp', 'A parts store room with labelled bins and the inventory system open on a desk monitor', 1024, 572],
  ['Quote checking for a jewellery manufacturer', 'Every metal, stone and labour line is re-priced, and mistakes are marked in colour.', '/precision-variance', '/assets/images/Variation tool -creation jewles/variance-hero.webp', 'The quote checker open on a monitor beside a gold ring and callipers', 800, 572],
  ['A sales pipeline CRM for B2B teams', 'Leads, deals, tasks and meeting minutes in one shared pipeline.', '/sales-pipeline-crm', '/assets/images/B2B SALES PIPELINE CRM - intsys/crm-infographic-800.webp', 'Illustration of leads moving through a sales pipeline to a purchase order', 800, 447],
  ['A deal pipeline for advisory firms', 'Fundraises, investors, client projects and payouts in one platform.', '/deal-pipeline-platform', '/assets/images/ECOSYSTEM -esv/deal-platform-infographic-800.webp', 'Illustration of scattered emails and sheets becoming one deal dashboard', 800, 446],
] as const;

const WALL = [
  ['webber-electrocorp', 'hereafter', 'audio-arcade', 'smayaa', 'iris-speciality'],
  ['growwings', 'siddhants-world', 'hotel-ashray', 'intsys-technologies', 'shaayaree'],
  ['earlyseed-ventures', 'spirits-demo', 'aquila-learning', 'prasan-solutions', 'aarin-redij'],
];

const Arrow = () => <i className="ph ph-arrow-right" aria-hidden="true" />;

export default function Home() {
  return (
    <main className="home">
      <Schema path="/" local />

      <section className="hero-tree">
        <div className="hero-stage" aria-hidden="true">
          <LivingTree />
          <div className="fruit fruit-a"><i className="ph ph-package" /><span><b>New order</b>40 × Copper busbar</span></div>
          <div className="fruit fruit-b"><i className="ph ph-check-circle" /><span><b>Stock promised</b>Nobody can sell it twice</span></div>
          <div className="fruit fruit-c"><i className="ph ph-truck" /><span><b>Dispatched</b>Every record updated</span></div>
        </div>
        <div className="container hero-words">
          <h1><span>Build what moves </span><span className="lit">business forward.</span></h1>
          <p>Custom inventory systems, CRMs and websites for growing businesses in India. Built around how your team already works, live in <span className="nowrap">4–10 weeks</span>.</p>
          <div className="ims-actions">
            <a href={AUDIT} className="btn-primary">Book a free workflow audit <Arrow /></a>
            <a href="/projects" className="btn-glass">See our work</a>
          </div>
        </div>
      </section>

      <section className="container home-help" aria-labelledby="help-title">
        <div className="home-head"><h2 id="help-title">Built for the way your business runs</h2><p>Pick yours to see what one live system would look like.</p></div>
        <div className="help-cards">
          {HELP.map(([art, title, text, href]) => (
            <a key={href} href={href} className={`help-card is-${art}`}><IndustryArt kind={art} /><div><h3>{title}</h3><p>{text}</p></div><Arrow /></a>
          ))}
        </div>
      </section>

      <section className="home-desk">
        <div className="container">
          <div className="home-head"><h2>Follow one order through the system</h2><p>No retyping, no calling the godown, no two people selling the same stock. Press a step and watch everything move.</p></div>
          <div className="desk-stage"><LiveDesk /></div>
          <div className="home-about">
            <p>Arboreal Labs is a custom software and website studio. We specialise in <a href="/sales-pipeline-crm">CRMs</a> and <a href="/inventory-management">inventory management systems</a> with AI built in, designed around how your team already works and ready in 4 to 10 weeks. We also design <a href="/website-solutions">websites that bring in leads</a>, then keep them growing with SEO and content updates.</p>
            <ul>
              <li><s>WhatsApp groups</s><b>One live system</b></li>
              <li><s>Excel sheets</s><b>Everyone sees the same numbers</b></li>
              <li><s>Manual matching</s><b>Every movement on record</b></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="one-system">
        <div className="one-system-stage">
          <svg className="one-system-svg" role="img" aria-label="Animation: five separate business tools (sales, marketing, inventory, logistics and presence) get wired together by Arboreal Labs into one connected system." preserveAspectRatio="xMidYMid meet" />
          <div className="one-system-progress" aria-hidden="true"><span /></div>
        </div>
      </section>

      <section className="container home-work" aria-labelledby="work-title">
        <div className="home-head home-head--row"><h2 id="work-title">Systems we&apos;ve built for real businesses</h2><a href="/projects" className="btn-glass">All custom software</a></div>
        <div className="work-bento">
          {WORK.map(([title, text, href, src, alt, w, h]) => (
            <a key={href} href={href}><img src={src} alt={alt} width={w} height={h} loading="lazy" /><div><h3>{title}</h3><p>{text}</p></div><Arrow /></a>
          ))}
        </div>
      </section>

      <section className="home-wall">
        <div className="wall" aria-hidden="true">
          {WALL.map((col, i) => (
            <div key={i} className="wall-col">{[...col, ...col].map((s, j) => <img key={j} src={`/assets/images/Portfolio/${s}-560.webp`} alt="" width={560} height={350} loading="lazy" />)}</div>
          ))}
        </div>
        <div className="container"><div className="wall-words">
          <h2>Websites that bring people in</h2>
          <p>From a drum school to an investment firm: sites we designed, rebuilt or look after every month.</p>
          <div className="ims-actions"><a href="/websites" className="btn-primary">See the websites <Arrow /></a><a href="/free-website-teardown" className="btn-glass">Get a free teardown of yours</a></div>
        </div></div>
      </section>

      <div className="container"><ProofStrip /></div>
      <div className="container"><HowWeWork /></div>
      <div className="container"><LeadSection title="Still running on Excel and WhatsApp?" text="Book a free 30-min audit. We will look at how your team works today and show you what one live system would look like." /></div>
    </main>
  );
}
