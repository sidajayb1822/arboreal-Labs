import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';

export const metadata = metadataFor('/terms');

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path="/terms" type="WebPage" />
      <Content file="pages/terms" />
    </main>
  );
}
