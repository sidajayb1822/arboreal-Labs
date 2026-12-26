import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';

export const metadata = metadataFor('/websites');

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path="/websites" type="CollectionPage" />
      <Content file="pages/websites" />
    </main>
  );
}
