import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { inventoryFaqs } from '@/lib/faqs';
import { CaseStudy, DemoVideo, FaqSection, LeadSection, RelatedLinks, industryLinks, pendingResult } from '@/components/sections';

const PATH = '/inventory-management';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <main className="page-header container ims-page">
      <Schema path={PATH} service="Inventory management system" faqs={inventoryFaqs} />
      <Content file="pages/inventory-management" slots={{
        'case-study': <>
          <DemoVideo />
          <CaseStudy title="Built for an EV battery manufacturer" client="EV battery manufacturer"
            problem="Production ran across disconnected spreadsheets. Stock counts did not agree, and shortages were found on the shop floor."
            built="One live system for orders, parts lists, stock, production planning, purchasing and dispatch, with barcode scanning at the bench."
            result={pendingResult('[RESULT: e.g. replaced 6 Excel sheets]')} />
        </>,
        'before-cta': <>
          <RelatedLinks title="Built for your industry" links={industryLinks} />
          <FaqSection faqs={inventoryFaqs} title={<>Inventory systems, <span className="span-red">answered</span></>} intro="What business owners ask before they replace their spreadsheets." />
          <RelatedLinks service={PATH} links={[
            ['How to manage inventory in a growing business', '/blog/how-to-manage-inventory', 'Guide'],
            ['7 signs your business has outgrown spreadsheets', '/blog/signs-you-have-outgrown-spreadsheets', 'Guide'],
            ['B2B sales pipeline CRM', '/sales-pipeline-crm', 'Project'],
          ]} />
        </>,
        lead: <LeadSection title="Tell us how you track stock today" text="Book a free 30-minute workflow audit. We will show you what a system built around your factory would look like." service="Inventory system" />,
      }} />
    </main>
  );
}
