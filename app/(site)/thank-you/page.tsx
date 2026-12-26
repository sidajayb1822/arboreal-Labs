import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata = metadataFor('/thank-you');

export default function Page() {
  return (
    <main className="page-header container thanks">
      <Schema path="/thank-you" />
      <div className="thanks-sprout" data-sprout-tip aria-hidden="true" />
      <h1 className="page-title">Thanks — we&apos;ll reach out <span className="span-red">within a few hours.</span></h1>
      <p className="page-subline">Want to move faster? Message us on WhatsApp or give us a call.</p>
      <div className="ims-actions">
        <a href={site.whatsapp} target="_blank" rel="noopener" className="btn-primary magnetic">Chat on WhatsApp <i className="ph ph-whatsapp-logo" aria-hidden="true" /></a>
        <a href={site.phoneHref} className="text-link">Call {site.phone}</a>
      </div>
      <h2 className="related-title">Worth a read while you wait</h2>
      <div className="related-links">
        <a href="/inventory-management" className="glass-panel"><small>Case study</small><span>An inventory system for an EV battery manufacturer</span><i className="ph ph-arrow-right" aria-hidden="true" /></a>
        <a href="/precision-variance" className="glass-panel"><small>Case study</small><span>Catching wrong prices in jewellery quotes</span><i className="ph ph-arrow-right" aria-hidden="true" /></a>
      </div>
    </main>
  );
}
