import { metadataFor } from '@/lib/seo';
import { IndustryPage } from '@/components/IndustryPage';
import { pendingResult } from '@/components/sections';

const PATH = '/inventory-software-jewellery';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <IndustryPage path={PATH} service="Jewellery inventory software" tagline="For jewellery businesses"
      h1={<>Inventory software for jewellery businesses in India</>}
      intro="Know where every gram of metal, every stone and every finished piece is, and catch pricing mistakes before a quote goes out."
      pains={['Metal, stones and finished pieces are tracked in separate books and sheets', 'Pieces move between the workshop, the counter and job workers with no clear record', 'Every quote is checked by hand against the rate chart', 'A physical count and the records rarely agree']}
      solutions={[
        ['stack', 'One record for metal, stones and pieces', 'The live inventory module shows what is on hand, what is committed and what is free at each location, all in one place.'],
        ['barcode', 'Every movement on record', 'Barcode scanning and a signed stock ledger show what moved, when and who moved it.'],
        ['scales', 'Quotes checked in seconds', 'Precision Variance Analysis re-prices every metal, stone and labour line from your own master rates and marks the mistakes in red.'],
        ['snowflake', 'Counts you can trust', 'Freeze a dated baseline of all stock, then compare it with what has moved since. Differences show up straight away.'],
      ]}
      proof={{ title: 'A quote checker for a jewellery manufacturer', text: 'We built a quote checker for a jewellery manufacturer. It reads rates from their existing ERP without changing it, and colour-codes every line of a quote before the customer sees it.', href: '/precision-variance', cta: 'See how it works', result: pendingResult('[RESULT: e.g. hours saved per quote check]'), image: '/assets/images/Variation tool -creation jewles/variance-hero.webp', alt: 'The variance tool on a desktop monitor, with quote lines marked green, amber and red', width: 800, height: 572 }}
      faqs={[
        { q: 'Can it track gold by weight and purity?', a: 'We set up your items the way you already describe them, including weight, purity and stone details. Show us how you record stock today during the free audit, and we will map it from there.' },
        { q: 'We already use a jewellery ERP. Do we have to replace it?', a: 'No. Our quote checker works on top of a client’s existing ERP and only reads from it. We will look at your setup and tell you what makes sense to keep.' },
        { q: 'Can different customers have different rates?', a: 'Yes. The quote checker uses each customer’s own rate chart, falls back to your base chart where there is no rate, and lets you add a pricing rule for one customer.' },
        { q: 'How long does it take?', a: 'Most systems are ready to use in 4 to 10 weeks, and you see progress every week. We give you a timeline after the free audit.' },
      ]}
      reading={[['How to manage inventory in a growing business', '/blog/how-to-manage-inventory', 'Guide'], ['Inventory management system', '/inventory-management', 'Project']]}
      closing="Tell us how you track your stock today" />
  );
}
