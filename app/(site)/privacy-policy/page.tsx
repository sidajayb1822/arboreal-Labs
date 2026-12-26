import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';

export const metadata = metadataFor('/privacy-policy');

export default function Page() {
  return (
    <main className="page-header container">
      <Schema path="/privacy-policy" type="WebPage" />
      <Content file="pages/privacy-policy" />
    </main>
  );
}
