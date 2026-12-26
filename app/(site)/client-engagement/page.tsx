import { Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';

export const metadata = metadataFor('/client-engagement');

export default function Page() {
  return (
    <main className="page-header container ims-page">
      <Schema path="/client-engagement" type="WebPage" />
      <Content file="pages/client-engagement" />
    </main>
  );
}
