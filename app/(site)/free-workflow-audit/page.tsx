import { metadataFor } from '@/lib/seo';
import { LandingPage } from '@/components/LandingPage';

const PATH = '/free-workflow-audit';
export const metadata = metadataFor(PATH);

export default function Page() {
  return (
    <LandingPage path={PATH} title={<>Get a free 30-minute <span className="span-red">workflow audit</span></>}
      subline="We'll look at how your team tracks stock, orders and work today, and show you what a system built around your process would look like. No cost, no obligation."
      formTitle="Tell us where to reach you" submitLabel="Book my free audit"
      get={['A walk through how stock, orders and work move through your business today', 'The steps where time, stock or orders are slipping', 'A clear picture of the system we would build, and how long it would take']}
      who={['Manufacturers, traders, distributors and jewellery businesses', 'Service and consulting firms juggling deals, projects and tasks', 'Teams still running on Excel sheets and WhatsApp groups']} />
  );
}
