import { metadataFor } from '@/lib/seo';
import { IndustryPage } from '@/components/IndustryPage';
import { pendingResult } from '@/components/sections';

const PATH = '/inventory-software-distribution';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <IndustryPage path={PATH} service="Distribution inventory software" tagline="For traders and distributors"
      h1={<>Inventory software for traders and distributors in India</>}
      intro="See what is in stock, what is already promised and what needs reordering, across every godown, without calling anyone."
      pains={['Stock is promised to one customer after it has been sold to another', 'Each godown keeps its own sheet, and none of them agree', 'Reorders go out only when the shelf is already empty', 'Orders come in on WhatsApp and get missed or typed in twice']}
      solutions={[
        ['stack', 'Sell only what is really free', 'Live stock is split into on hand, committed and available, so your team knows what can be promised before they say yes.'],
        ['map-pin', 'Every location in one view', 'Stock is held by location with a warehouse map, so you can see where each item is without phoning the godown.'],
        ['warning-circle', 'Reorder before you run out', 'Reorder alerts and shortage forecasts tell you what to buy and when, based on live stock.'],
        ['clipboard-text', 'One list for every order', 'Each order moves through clear stages, from draft to dispatched. Stock is locked when the order is confirmed.'],
      ]}
      proof={{ title: 'The same live stock record a factory runs on', text: 'Our inventory system was built for an EV battery manufacturer, where thousands of parts move between purchase, storage, production and dispatch. The stock, purchasing and dispatch modules are the ones a trading business needs too.', href: '/inventory-management', cta: 'See the inventory system', result: pendingResult('[RESULT: e.g. replaced 6 Excel sheets]'), image: '/assets/images/IMS - Yaha/ims-warehouse.webp', alt: 'A store room with labelled bins, a barcode printer and the inventory system open on a desk', width: 1024, height: 572 }}
      faqs={[
        { q: 'Can it handle more than one godown?', a: 'Yes. Stock is tracked by location, so you can see each godown on its own or your whole business together.' },
        { q: 'Can it work with Tally?', a: 'Tell us how you use Tally during the free audit. We will look at what should move between the two systems and confirm what is possible before we quote.' },
        { q: 'Can we bring in our existing Excel data?', a: 'Yes. Moving your existing data across and training your team are part of getting you live.' },
        { q: 'What does it cost?', a: 'Every system is built around your process, so we give you a quote after a free audit.' },
      ]}
      reading={[['How to manage inventory in a growing business', '/blog/how-to-manage-inventory', 'Guide'], ['7 signs your business has outgrown spreadsheets', '/blog/signs-you-have-outgrown-spreadsheets', 'Guide']]}
      closing="Tell us how you track your stock today" />
  );
}
