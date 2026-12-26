import type { Metadata } from 'next';
import { findPost, posts } from './posts';
import { site } from './site';

// One row per page: [title, meta description, short name for breadcrumbs and share images].
// Titles aim for 60 characters or fewer, descriptions for 155 or fewer (npm run check enforces it).
export const pages: Record<string, [title: string, description: string, name: string]> = {
  '/': ['Custom Inventory Software, CRM & Website Development in Mumbai | Arboreal Labs', 'Arboreal Labs builds custom inventory systems, CRMs and lead-generating websites for growing businesses in India. Live in 4–10 weeks. Book a free workflow audit.', 'Build what moves business forward.'],
  '/custom-solutions': ['Custom Software Development in Mumbai | Arboreal Labs', 'Custom inventory systems, CRMs and workflow tools built around how your business works. Mumbai-based, ready in 4 to 10 weeks and fully managed.', 'Custom Software Development'],
  '/website-solutions': ['Website Design & Development in Mumbai | Arboreal Labs', 'Custom websites and landing pages that bring in leads for businesses in India, with SEO from day one and ongoing care. Get a free website teardown.', 'Website Design & Development'],
  '/inventory-management': ['Inventory Management System in India | Arboreal Labs', 'A custom inventory management system for manufacturers in India: orders, stock, BOMs, production planning and procurement in one live system.', 'Inventory Management System'],
  '/sales-pipeline-crm': ['B2B Sales Pipeline CRM in India | Arboreal Labs', 'A custom B2B sales CRM for teams in India. Track every lead from first call to purchase order, with tasks, meeting minutes and target dashboards.', 'B2B Sales Pipeline CRM'],
  '/deal-pipeline-platform': ['Deal Pipeline Platform for Firms in India | Arboreal Labs', 'One platform for advisory and investment banking firms in India: intake forms, deal pipelines, fundraise tracking, investor CRM, tasks and HR.', 'Deal Pipeline & Firm Operations Platform'],
  '/precision-variance': ['Jewellery Quote Checking Software India | Arboreal Labs', 'Drop in a jewellery quotation and see every metal, stone and labour line checked against your master rates. Built for jewellery businesses in India.', 'Precision Variance Analysis'],
  '/inventory-software-jewellery': ['Jewellery Inventory Software in Mumbai | Arboreal Labs', 'Custom inventory software for jewellery businesses in Mumbai and across India. Track metal, stones and finished pieces, and check every quote.', 'Inventory Software for Jewellery Businesses'],
  '/inventory-software-distribution': ['Distributor Inventory Software India | Arboreal Labs', 'Custom inventory software for traders and distributors in Mumbai and India. Live stock by location, reserved orders, reorder alerts and dispatch.', 'Inventory Software for Traders & Distributors'],
  '/inventory-software-manufacturing': ['Manufacturing Inventory Software India | Arboreal Labs', 'Custom inventory software for manufacturers in Mumbai and India. BOMs, production planning, shortage alerts and shop floor tracking in one system.', 'Inventory Software for Manufacturers'],
  '/free-workflow-audit': ['Free 30-Minute Workflow Audit, India | Arboreal Labs', 'Book a free 30-minute workflow audit. We look at how your team tracks stock, orders and work, and show what a system built around it would look like.', 'Free Workflow Audit'],
  '/free-website-teardown': ['Free Website Teardown, India | Arboreal Labs', "Get a free teardown of your website. We review your current site and show you exactly what's stopping it from bringing in leads.", 'Free Website Teardown'],
  '/projects': ['Custom Software Projects & Case Studies | Arboreal Labs', 'Inventory systems, sales CRMs, deal pipelines and more: custom software Arboreal Labs has built for manufacturing, service and consultancy businesses.', 'Projects'],
  '/websites': ["Website Portfolio: Live Sites We've Built | Arboreal Labs", 'Explore live websites Arboreal Labs has designed and built, sites we built with partners, concepts, and sites we actively manage with SEO and content.', 'Websites'],
  '/blog': ['Blog: Custom Software & Website Insights | Arboreal Labs', 'Practical guides for business owners on custom software, replacing spreadsheets, and websites that bring in leads, from the Arboreal Labs team.', 'Blog'],
  '/contact': ['Contact Arboreal Labs, Mumbai', 'Talk to Arboreal Labs in Mumbai about an inventory system, CRM or website. Call, WhatsApp, email or send the form. We reply within a few hours.', 'Contact'],
  '/thank-you': ['Thank You | Arboreal Labs', 'Thanks for getting in touch with Arboreal Labs. We will reach out within a few hours.', 'Thank You'],
  '/client-engagement': ['Client Engagement Tool | Arboreal Labs', 'Every client touchpoint, update and approval in one place, with the context your team needs to deliver. This module is in active development.', 'Client Engagement'],
  '/privacy-policy': ['Privacy Policy | Arboreal Labs', 'How Arboreal Labs collects, uses, and protects your personal information.', 'Privacy Policy'],
  '/terms': ['Terms of Service | Arboreal Labs', "The terms and conditions governing your use of Arboreal Labs' website, platforms, and services.", 'Terms of Service'],

  '/blog/ai-competitive-advantage': ['Does AI Give You a Competitive Advantage? | Arboreal Labs', 'AI can give a growing business hours back every week and the speed of a bigger team. Where it pays off, the trap to avoid, and how to keep your edge.', 'Does AI Give You a Competitive Advantage? Yes, If You Use It Well'],
  '/blog/custom-software-vs-off-the-shelf': ['Custom Software vs Off-the-Shelf: How to Decide', 'Off-the-shelf tools are quick to start but can box you in. Here is a plain-language way to decide when custom software is worth it, and when it is not.', 'Custom Software vs Off-the-Shelf: How to Decide for Your Business'],
  '/blog/get-your-business-recommended-by-chatgpt': ['How to Get Your Business Recommended by ChatGPT', 'More customers now ask ChatGPT and AI search who to hire. Here is how AI tools choose which businesses to recommend, and what to fix so they pick yours.', 'How to Get Your Business Recommended by ChatGPT and AI Search'],
  '/blog/how-long-does-custom-software-take': ['How Long Does It Take to Build Custom Software?', 'Most custom business systems take 4 to 10 weeks to build. Here is what happens in each stage, what slows projects down, and how to avoid delays.', 'How Long Does It Take to Build Custom Software?'],
  '/blog/how-to-manage-inventory': ['How to Manage Inventory in a Growing Business', 'A practical guide to managing inventory as your business grows: how to stop running out, cut dead stock and know exactly what your stock is worth.', 'How to Manage Inventory in a Growing Business: A Simple Guide'],
  '/blog/signs-you-have-outgrown-spreadsheets': ['7 Signs Your Business Has Outgrown Spreadsheets', 'Spreadsheets are a brilliant way to start, but they quietly break as a business grows. Here are seven warning signs, and what to do when you spot them.', '7 Signs Your Business Has Outgrown Spreadsheets'],
  '/blog/template-vs-custom-website': ['Template vs Custom Website: What You Really Get', 'Templates are cheap and fast, custom websites cost more. Here is an honest look at what each one gives you, and how to choose the right fit.', 'Template vs Custom Website: What You Really Get for Your Money'],
  '/blog/website-that-brings-in-leads': ['What Makes a Business Website Bring In Leads', 'A good-looking website is not the same as one that brings in customers. Here are the seven things that turn visitors into enquiries, in plain language.', 'What Makes a Business Website Actually Bring In Leads'],

  '/websites/aarin-redij': ['Aarin Redij | Website Projects | Arboreal Labs', 'A bold personal portfolio for a content strategist and agency founder, built around his campaigns and the numbers behind them.', 'Aarin Redij'],
  '/websites/aquila-learning': ['Aquila | Website Projects | Arboreal Labs', 'A women-led capability platform for corporates, universities, rural India and social impact. Built with Growwings, and managed by us.', 'Aquila'],
  '/websites/arboreal-labs': ['Our Own Website | Website Projects | Arboreal Labs', 'Our own studio site: a fast, animated home for our custom systems, product case studies and web work.', 'Our Own Website'],
  '/websites/audio-arcade': ['Audio Arcade | Website Projects | Arboreal Labs', 'Premium drum and guitar classes in Thakur Village, with trial bookings, a student showcase and a student portal.', 'Audio Arcade'],
  '/websites/earlyseed-ventures': ['Earlyseed Ventures | Website Projects | Arboreal Labs', 'An advisory firm connecting founders with the right private equity investors. Built with Hereafter, and managed by us.', 'Earlyseed Ventures'],
  '/websites/growwings': ['Grow Wings | Website Projects | Arboreal Labs', 'A playful, interactive home for a life skills training company, on a leaner, faster setup. Built with Growwings, with SEO managed by us.', 'Grow Wings'],
  '/websites/gym-demo': ['Arboreal Gym | Website Projects | Arboreal Labs', 'A concept site for a mixed martial arts gym: programmes, coaches, facilities, class schedule and memberships, built to turn visitors into members.', 'Arboreal Gym'],
  '/websites/hereafter': ['Hereafter | Website Projects | Arboreal Labs', 'A multidisciplinary creative practice combining research, visual design and writing, supporting organisations driving social and environmental change.', 'Hereafter'],
  '/websites/hotel-ashray': ['Hotel Ashray | Website Projects | Arboreal Labs', 'A warm, heritage-style website for a Pune hotel that has been turning stays into stories since 1997. Built with Hereafter.', 'Hotel Ashray'],
  '/websites/intsys-technologies': ['Intsys Technologies | Website Projects | Arboreal Labs', 'A surveillance and weighing solutions provider with over two decades of experience, serving manufacturing, warehousing and logistics firms.', 'Intsys Technologies'],
  '/websites/iris-speciality': ['Iris Speciality Chemicals | Website Projects | Arboreal Labs', "Premium raw materials and specialty chemicals for paint and ink makers, delivered to India's leading manufacturers. Built with Hereafter.", 'Iris Speciality Chemicals'],
  '/websites/prasan-solutions': ['Prasan Solutions | Website Projects | Arboreal Labs', 'An online store for natural food colours, antioxidants, antimicrobials and oleoresins that keep food fresh, naturally. Built with an independent designer.', 'Prasan Solutions'],
  '/websites/prologue': ['Prologue by Earlyseed Ventures | Arboreal Labs', 'A founder-first ecosystem preparing startups for investment, with pre-funding services, bootcamps and mentorship. Built with Hereafter, managed by us.', 'Prologue by Earlyseed Ventures'],
  '/websites/shaayaree': ['Shaayaree Patil | Website Projects | Arboreal Labs', 'A portfolio for a Bharatanatyam dancer: her training, performances, gallery and repertoire, with bookings one click away.', 'Shaayaree Patil'],
  '/websites/siddhants-world': ["Siddhant's World | Website Projects | Arboreal Labs", 'A gamified portfolio: a pixel-art planet visitors click into and explore, instead of scrolling a list of work.', "Siddhant's World"],
  '/websites/smayaa': ['SMAYAA.ai | Website Projects | Arboreal Labs', 'The launch website for an AI-powered water intelligence platform that helps steel, power, cement and other industries cut freshwater use.', 'SMAYAA.ai'],
  '/websites/spirits-demo': ['A Labs Spiritz | Website Projects | Arboreal Labs', 'A concept site for a small-batch craft spirits brand: an age check at the door, the collection, cocktail recipes and where to buy.', 'A Labs Spiritz'],
  '/websites/webber-electrocorp': ['Webber Electrocorp | Website Projects | Arboreal Labs', 'A company landing page built to their brand guidelines, showcasing their full product range and the industries they serve.', 'Webber Electrocorp'],
};
// Articles in content/posts register themselves.
for (const p of posts) pages[`/blog/${p.slug}`] = [p.seoTitle, p.description, p.title];

export const NOINDEX = ['/thank-you', '/client-engagement'];
export const canonical = (path: string) => site.url + (path === '/' ? '/' : path);
export const slugsUnder = (prefix: string) => Object.keys(pages).filter((p) => p.startsWith(prefix)).map((p) => p.slice(prefix.length));
/** Blog posts share their cover; every other page gets a generated branded card (app/og). */
export const shareImage = (path: string) =>
  path.startsWith('/blog/') ? (findPost(path.slice(6)) ? `/blog-cover/${path.slice(6)}.jpg` : `/assets/images${path}.jpg`) : `/og/${path === '/' ? 'home' : path.slice(1).replaceAll('/', '--')}.png`;

export function metadataFor(path: string): Metadata {
  const [title, description] = pages[path];
  const image = { url: shareImage(path), width: path.startsWith('/blog/') ? 1600 : 1200, height: path.startsWith('/blog/') ? 840 : 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: canonical(path) },
    openGraph: { title, description, url: canonical(path), siteName: site.name, locale: 'en_IN', type: path.startsWith('/blog/') ? 'article' : 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    ...(NOINDEX.includes(path) && { robots: { index: false, follow: true } }),
  };
}
