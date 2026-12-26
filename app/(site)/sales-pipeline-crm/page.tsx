import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { crmFaqs } from '@/lib/faqs';
import { CaseStudy, FaqSection, LeadSection, RelatedLinks, pendingResult } from '@/components/sections';

const PATH = '/sales-pipeline-crm';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <main className="page-header container ims-page ff-theme-light theme-crm">
      <Schema path={PATH} service="CRM development" faqs={crmFaqs} />
      <Content file="pages/sales-pipeline-crm" slots={{
        'case-study': <CaseStudy title="Built for a B2B sales team" client="B2B company selling to industrial customers"
          problem="Follow-ups lived in people’s heads, lead history was lost at handover, and lost deals left no reason behind."
          built="One shared pipeline for marketing and sales, from first call to purchase order, with tasks, meeting minutes and live targets."
          result={<>The team learned how long a prospect usually takes to convert, so they know when to push and when to move on. {pendingResult('[RESULT: add a sales or time-saved figure]')}</>} />,
        'before-cta': <>
          <FaqSection faqs={crmFaqs} title={<>Sales CRM, <span className="span-red">answered</span></>} />
          <RelatedLinks service={PATH} links={[
            ['7 signs your business has outgrown spreadsheets', '/blog/signs-you-have-outgrown-spreadsheets', 'Guide'],
            ['Custom software vs off-the-shelf', '/blog/custom-software-vs-off-the-shelf', 'Guide'],
            ['Inventory management system', '/inventory-management', 'Project'],
          ]} />
        </>,
        lead: <LeadSection title="Tell us how your team sells" text="Book a free 30-minute workflow audit. We will map your sales steps and show you what a pipeline built around them would look like." service="CRM" />,
      }} />
    </main>
  );
}
