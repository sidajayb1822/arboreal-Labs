import { Content } from '@/lib/content';
import { metadataFor, slugsUnder } from '@/lib/seo';
import { Schema } from '@/lib/schema';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => slugsUnder('/websites/').map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => metadataFor(`/websites/${(await params).slug}`);

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return (
    <main className="page-header container pf-case">
      <Schema path={`/websites/${slug}`} />
      <Content file={`websites/${slug}`} />
    </main>
  );
}
