import { metadataFor } from '@/lib/seo';
import { IndustryPage } from '@/components/IndustryPage';
import { pendingResult } from '@/components/sections';

const PATH = '/inventory-software-manufacturing';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <IndustryPage path={PATH} service="Manufacturing inventory software" tagline="For manufacturers"
      h1={<>Inventory software for manufacturers in India</>}
      intro="One live system for orders, parts, production and dispatch, so a missing part never stops the line without warning."
      pains={['A missing part is found only when the line stops', 'Every production line has its own spreadsheet', 'Nobody can say how much stock is already promised to an order', 'Purchase, stores and production work from different numbers']}
      solutions={[
        ['calendar-check', 'See shortages weeks ahead', 'The production planner turns your plan into the exact parts you need, takes away what is in stock and shows what you are short of.'],
        ['tree-structure', 'Parts lists that stay correct', 'Multi-level bills of materials with costs, lead times and approved substitutes, imported from your existing Excel files.'],
        ['wrench', 'A clear view of the shop floor', 'Operators see their work orders on a touch screen, scan parts into each kit, and log scrap and quality checks as they go.'],
        ['truck', 'Purchase and stores in step', 'Purchase requests and goods receipts update the same stock record, so an order only shows as received when the stock is really there.'],
      ]}
      proof={{ title: 'Built for an EV battery manufacturer', text: 'They moved from disconnected spreadsheets to one live system covering orders, parts lists, stock, production planning, purchasing and dispatch.', href: '/inventory-management', cta: 'See the inventory system', result: pendingResult('[RESULT: e.g. replaced 6 Excel sheets]'), image: '/assets/images/IMS - Yaha/ims-warehouse.webp', alt: 'A parts store room with labelled bins, a barcode printer and the inventory system open on a desk', width: 1024, height: 572 }}
      faqs={[
        { q: 'Can it handle multi-level BOMs?', a: 'Yes. Parts lists can go through several levels of sub-assemblies, and you can import them from CSV or Excel files.' },
        { q: 'Will our shop floor team find it easy to use?', a: 'The shop floor view is made for touch screens and shows only what an operator needs: their work orders, the parts to scan and the checks to complete. We also train your team before you go live.' },
        { q: 'How long does it take for a factory?', a: 'A focused system for stock, orders and reorders usually takes 4 to 10 weeks. Setups with multi-level parts lists and production planning can take longer. We give you a timeline after the free audit.' },
        { q: 'Can people see only what they need?', a: 'Yes. The system has eight roles, from operator to admin, and each one sees only the screens for their job.' },
      ]}
      reading={[['How to manage inventory in a growing business', '/blog/how-to-manage-inventory', 'Guide'], ['How long does custom software take?', '/blog/how-long-does-custom-software-take', 'Guide']]}
      closing="Tell us how your factory tracks stock today" />
  );
}
