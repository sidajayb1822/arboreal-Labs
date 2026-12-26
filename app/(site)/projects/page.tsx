import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { LeadSection } from '@/components/sections';

export const metadata = metadataFor('/projects');

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path="/projects" type="CollectionPage" />
      <Content file="pages/projects" slots={{
        lead: <LeadSection title="Want a system like these?" text="Book a free 30-minute workflow audit. We will show you what we would build around the way your team works." />,
      }} />
    </main>
  );
}
