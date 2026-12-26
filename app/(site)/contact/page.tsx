import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { fullAddress } from '@/lib/site';
import { LeadForm } from '@/components/LeadForm';
import { ContactLinks } from '@/components/sections';

export const metadata = metadataFor('/contact');

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path="/contact" type="ContactPage" local />
      <div className="contact-grid">
        <div>
          <p className="tagline">Contact Us</p>
          <h1 className="page-title">Let&apos;s build together</h1>
          <p>Tell us exactly what you&apos;re looking for. We read every message and reply within a few hours. No spam, just real help.</p>
          <ContactLinks />
          <address>{fullAddress}</address>
        </div>
        <LeadForm submitLabel="Send my request" />
      </div>
      <section>
        <h2 className="display-font related-title">Find us in Kandivali, Mumbai</h2>
        <div className="map-box"><iframe src={`https://www.google.com/maps?q=${encodeURIComponent('Challengers, Thakur Village, Kandivali East, Mumbai')}&output=embed`} title="Map of Arboreal Labs in Thakur Village, Kandivali, Mumbai" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </section>
    </main>
  );
}
