import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { dealFaqs } from '@/lib/faqs';
import { CaseStudy, FaqSection, LeadSection, RelatedLinks, pendingResult } from '@/components/sections';

const PATH = '/deal-pipeline-platform';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <main className="page-header container ims-page theme-deal">
      <Schema path={PATH} service="Deal pipeline and firm operations software" faqs={dealFaqs} />
      <Content file="pages/deal-pipeline-platform" slots={{
        'case-study': <CaseStudy title="Built for an advisory firm" client="Investment banking and advisory firm"
          problem="Founder enquiries arrived by email, forms and messages. Fundraise status lived in a sheet that was soon out of date."
          built="One platform for founder intake, fundraise tracking, investor records, client projects, partner fees and HR."
          result={pendingResult('[RESULT: one real outcome for this firm]')} />,
        'before-cta': <>
          <FaqSection faqs={dealFaqs} title={<>Deal platform, <span className="span-red">answered</span></>} />
          <RelatedLinks service={PATH} links={[
            ['Custom software vs off-the-shelf', '/blog/custom-software-vs-off-the-shelf', 'Guide'],
            ['How long does custom software take?', '/blog/how-long-does-custom-software-take', 'Guide'],
            ['B2B sales pipeline CRM', '/sales-pipeline-crm', 'Project'],
          ]} />
        </>,
        lead: <LeadSection title="Tell us how your firm runs deals" text="Book a free 30-minute workflow audit. We will look at how enquiries, deals and tasks move today and show you what one platform would look like." service="Other custom software" />,
      }} />
    </main>
  );
}
