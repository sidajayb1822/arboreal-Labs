import { Content, faqsIn } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { LeadSection, ProofStrip, RelatedLinks } from '@/components/sections';

const PATH = '/website-solutions';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path={PATH} service="Website design and development" faqs={faqsIn('pages/website-solutions')} />
      <Content file="pages/website-solutions" slots={{
        proof: <ProofStrip testimonials={2} />,
        lead: <>
          <RelatedLinks service="/website-solutions" links={[['What makes a website bring in leads', '/blog/website-that-brings-in-leads', 'Guide'], ['Template vs custom website', '/blog/template-vs-custom-website', 'Guide'], ['See all our websites', '/websites', 'Portfolio']]} />
          <LeadSection title="Find out what your website is missing" text="Get a free teardown. We will review your current site and show you exactly what is stopping it from bringing in leads." service="New website" submitLabel="Get my free teardown" />
        </>,
      }} />
    </main>
  );
}
