import { Content, faqsIn, postMeta } from '@/lib/content';
import { metadataFor, slugsUnder } from '@/lib/seo';
import { Schema } from '@/lib/schema';
import { AUDIT, TEARDOWN } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => slugsUnder('/blog/').map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params;
  const meta = metadataFor(`/blog/${slug}`);
  return { ...meta, authors: [{ name: postMeta(slug).byTeam ? 'Arboreal Labs' : 'Arnav, Arboreal Labs' }], openGraph: { ...meta.openGraph, type: 'article' as const, publishedTime: postMeta(slug).published ?? postMeta(slug).date, modifiedTime: postMeta(slug).date } };
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const path = `/blog/${slug}`;
  const websites = postMeta(slug).section === 'Websites';
  return (
    <main className="page-header container blog-post">
      <Schema path={path} faqs={faqsIn(`blog/${slug}`)} article={postMeta(slug)} />
      <Content file={`blog/${slug}`} slots={{
        'end-cta': websites ? (
          <section className="blog-end-cta glass-card">
            <h2 className="display-font">Is your website <span className="span-red">bringing in customers?</span></h2>
            <p>Get a free website teardown. We will review your current site and show you what is stopping it from bringing in leads.</p>
            <div className="blog-cta-actions">
              <a href={`${TEARDOWN}?from=blog-${slug}-end`} className="btn-primary magnetic">Get a free website teardown</a>
              <a href="/websites" className="text-link">See websites we have built <i className="ph ph-arrow-right" aria-hidden="true" /></a>
            </div>
          </section>
        ) : (
          <section className="blog-end-cta glass-card">
            <h2 className="display-font">Is your business <span className="span-red">outgrowing spreadsheets?</span></h2>
            <p>Book a free workflow audit. In 30 minutes we will look at how your team works today and show you what one live system would look like.</p>
            <div className="blog-cta-actions">
              <a href={`${AUDIT}?from=blog-${slug}-end`} className="btn-primary magnetic">Book a free workflow audit</a>
              <a href="/projects" className="text-link">See systems we have built <i className="ph ph-arrow-right" aria-hidden="true" /></a>
            </div>
          </section>
        ),
      }} />
    </main>
  );
}
