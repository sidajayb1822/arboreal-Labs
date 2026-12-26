import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { varianceFaqs } from '@/lib/faqs';
import { CaseStudy, FaqSection, LeadSection, RelatedLinks, pendingResult } from '@/components/sections';

const PATH = '/precision-variance';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <main className="page-header container ims-page ff-theme-light theme-variance">
      <Schema path={PATH} service="Jewellery quote verification software" faqs={varianceFaqs} />
      <Content file="pages/precision-variance" slots={{
        'case-study': <CaseStudy title="Built for a jewellery manufacturer" client="Jewellery manufacturer"
          problem="Every quote line was checked by hand against the rate chart, and large orders took hours to review."
          built="A quote checker that reads rates from their existing ERP and marks every line green, amber or red."
          result={pendingResult('[RESULT: e.g. hours saved per quote check]')} />,
        'before-cta': <>
          <FaqSection faqs={varianceFaqs} title={<>Quote checking, <span className="span-red">answered</span></>} />
          <RelatedLinks service={PATH} links={[
            ['Inventory software for jewellery businesses', '/inventory-software-jewellery', 'Industry'],
            ['Custom software vs off-the-shelf', '/blog/custom-software-vs-off-the-shelf', 'Guide'],
            ['Inventory management system', '/inventory-management', 'Project'],
          ]} />
        </>,
        lead: <LeadSection title="Tell us how you check quotes today" text="Book a free 30-minute workflow audit. Bring a sample quote and we will show you how the checks would work on your own rate charts." service="Other custom software" />,
      }} />
    </main>
  );
}
