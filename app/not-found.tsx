import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata = { title: 'Page Not Found | Arboreal Labs', robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="lost page-header container thanks">
        <div data-sprout-lost="" suppressHydrationWarning />
        <div className="err-code">4<span className="span-red">0</span>4</div>
        <h1 className="page-title">We can&apos;t find that page</h1>
        <p>It may have moved or been renamed. Here are some good places to go next.</p>
        <div className="ims-actions">
          <a href="/" className="btn-primary magnetic">Return home</a>
          <a href="/contact" className="text-link">Contact us <i className="ph ph-arrow-right" aria-hidden="true" /></a>
        </div>
        <div className="err-links">
          <a href="/custom-solutions" className="glass-card"><h2><i className="ph ph-cpu" aria-hidden="true" /> Custom Systems</h2><p>Software built for you.</p></a>
          <a href="/website-solutions" className="glass-card"><h2><i className="ph ph-globe-hemisphere-west" aria-hidden="true" /> Websites</h2><p>Sites that bring in leads.</p></a>
          <a href="/projects" className="glass-card"><h2><i className="ph ph-rocket-launch" aria-hidden="true" /> Our Projects</h2><p>Software and sites we&apos;ve built.</p></a>
        </div>
      </main>
      <Footer />
    </>
  );
}
