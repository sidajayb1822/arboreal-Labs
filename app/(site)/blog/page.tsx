import { BlogList, Content } from '@/lib/content';
import { metadataFor } from '@/lib/seo';
import { Schema } from '@/lib/schema';

const base = metadataFor('/blog');
export const metadata = { ...base, alternates: { ...base.alternates, types: { 'application/rss+xml': '/blog/feed.xml' } } };

export default function Page() {
  return (
    <main className="page-header container blog-index">
      <Schema path="/blog" type="CollectionPage" />
      <Content file="pages/blog" slots={{ articles: <BlogList /> }} />
    </main>
  );
}
