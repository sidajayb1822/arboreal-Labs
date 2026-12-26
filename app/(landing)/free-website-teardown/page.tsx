import { metadataFor } from '@/lib/seo';
import { LandingPage } from '@/components/LandingPage';

const PATH = '/free-website-teardown';
export const metadata = metadataFor(PATH);

const SITES = [['webber-electrocorp', 'Webber Electrocorp'], ['intsys-technologies', 'Intsys Technologies'], ['audio-arcade', 'Audio Arcade'], ['smayaa', 'SMAYAA.ai'], ['hotel-ashray', 'Hotel Ashray'], ['growwings', 'Grow Wings']];

export default function Page() {
  return (
    <LandingPage path={PATH} title={<>Get a free teardown of <span className="span-red">your website</span></>}
      subline="We'll review your current site and show you exactly what's stopping it from bringing in leads."
      formTitle="Where should we send it?" submitLabel="Get my free teardown" service="New website"
      get={['A review of what a new visitor sees and understands first', 'What makes people leave without getting in touch', 'A short list of fixes, with the most useful ones first']}
      who={['Businesses with a website that brings in few enquiries', 'Owners planning a new website or a redesign', 'Teams about to spend money on ads']}>
      <section aria-labelledby="work-title">
        <h2 className="display-font related-title" id="work-title">Websites we have worked on</h2>
        <div className="thumbs">
          {SITES.map(([slug, name]) => (
            <a key={slug} href={`/websites/${slug}`}><img src={`/assets/images/Portfolio/${slug}.webp`} alt={`${name} homepage`} width={1200} height={750} loading="lazy" /><span>{name}</span></a>
          ))}
        </div>
      </section>
    </LandingPage>
  );
}
