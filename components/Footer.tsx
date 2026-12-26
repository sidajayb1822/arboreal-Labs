import { AUDIT, site } from '@/lib/site';

const COLUMNS: [string, [string, string][]][] = [
  ['Services', [['Custom Software', '/custom-solutions'], ['Website Development', '/website-solutions'], ['Free Workflow Audit', '/free-workflow-audit'], ['Free Website Teardown', '/free-website-teardown']]],
  ['Solutions', [['Inventory Management', '/inventory-management'], ['Sales Pipeline CRM', '/sales-pipeline-crm'], ['Deal Pipeline Platform', '/deal-pipeline-platform'], ['Precision Variance', '/precision-variance']]],
  ['Industries', [['Jewellery', '/inventory-software-jewellery'], ['Traders & Distributors', '/inventory-software-distribution'], ['Manufacturers', '/inventory-software-manufacturing']]],
  ['Company', [['Projects', '/projects'], ['Websites', '/websites'], ['Blog', '/blog'], ['Contact', '/contact']]],
  ['Legal', [['Privacy Policy', '/privacy-policy'], ['Terms of Service', '/terms']]],
];

export function Footer() {
  return (
    <footer className="tone-ink">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/"><img src="/assets/images/Arboreal logo/logo-on-dark.webp" alt="Arboreal Labs" width={472} height={144} loading="lazy" /></a>
            <p>Custom software and lead-generating websites, built around how your business already works.</p>
            <address className="footer-contact">
              <a href={`mailto:${site.email}`}><i className="ph ph-envelope-simple" aria-hidden="true" />{site.email}</a>
              <a href={site.phoneHref}><i className="ph ph-phone" aria-hidden="true" />{site.phone}</a>
              <span><i className="ph ph-map-pin" aria-hidden="true" /><span>{site.address.street}, {site.address.city}, {site.address.region}, {site.address.country}</span></span>
            </address>
            <a href={`${AUDIT}?from=footer`} className="btn-primary magnetic">Book a free audit</a>
            <div className="footer-socials">
              <a href={site.social.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><i className="ph ph-linkedin-logo" /></a>
              <a href={site.social.x} target="_blank" rel="noopener" aria-label="X (Twitter)"><i className="ph ph-x-logo" /></a>
              <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><i className="ph ph-instagram-logo" /></a>
            </div>
          </div>
          <div className="footer-cols">
            {COLUMNS.map(([heading, links]) => (
              <div className="footer-col" key={heading}>
                <p className="footer-heading">{heading}</p>
                {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Arboreal Labs. All rights reserved. Serving businesses across Mumbai and India.</p>
          <div className="theme-toggle-group">
            <span className="theme-toggle-label" id="theme-toggle-label" suppressHydrationWarning>Light mode</span>
            <label className="theme-toggle" aria-label="Toggle light mode">
              <input type="checkbox" id="theme-switch" suppressHydrationWarning />
              <span className="theme-toggle-track"><i className="ph ph-moon-stars" /><i className="ph ph-sun" /><span className="theme-toggle-thumb" /></span>
            </label>
          </div>
        </div>
      </div>
    </footer>
  );
}
