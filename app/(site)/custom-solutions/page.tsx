import { Content, faqsIn } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { LeadSection, ProofStrip, RelatedLinks, industryLinks } from '@/components/sections';

const PATH = '/custom-solutions';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path={PATH} service="Custom software development" faqs={faqsIn('pages/custom-solutions')} />
      <Content file="pages/custom-solutions" slots={{
        proof: <ProofStrip />,
        lead: <>
          <RelatedLinks service="/custom-solutions" links={[...industryLinks, ['Custom software vs off-the-shelf', '/blog/custom-software-vs-off-the-shelf', 'Guide'], ['How long does custom software take?', '/blog/how-long-does-custom-software-take', 'Guide'], ['All our projects', '/projects', 'Projects']]} />
          <LeadSection title="Have a process that needs its own system?" text="Book a free 30-minute workflow audit. Tell us what slows your team down and we will show you what we would build." />
        </>,
      }} />
    </main>
  );
}
