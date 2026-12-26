# Launch checklist

Checked on 23 December 2026 against a local production build.

## Done

- [x] All 39 URLs in the brief return 200, plus `/client-engagement`, which is live today but was not in the brief
- [x] All 6 new pages work
- [x] Old `.html` addresses redirect to the clean URL
- [x] `sitemap.xml` lists 44 pages. `/thank-you` and `/client-engagement` are left out because they are set to noindex
- [x] Every page has its own title and description, one H1, a canonical URL, a share image and valid JSON-LD
- [x] No broken internal links or images, and no images without alt text
- [x] No accessibility errors on any page, in dark or light mode (axe, phone size)
- [x] Form: validation, UTM capture, `generate_lead`, redirect, and the error message when sending fails
- [x] Tracking events: WhatsApp, phone and email
- [x] Unfilled placeholders are hidden
- [x] Privacy policy wording is the same as the current live site

## Lighthouse, mobile

Measured on the living tree design. Accessibility, Best practices and SEO were 100 on all four pages.

| Page | Performance | Largest Contentful Paint (estimate) |
|---|---|---|
| `/` | 94 | 3.0 s |
| `/inventory-management` | 92 | 3.3 s |
| `/website-solutions` | 92 | 3.4 s |
| `/free-workflow-audit` | 95 | 2.9 s |

The estimate is over the 2.5 second target. Measure again on the live site, where Vercel's network also plays a part. Tracking tags will lower these scores a little.

## To do once it is on a public address

- [ ] Optional: fill in the items in `PLACEHOLDERS.md` (hidden on the site until then)
- [ ] Send one real test lead, and check it reaches the inbox and the CRM
- [ ] Run Google's Rich Results Test on `/`, `/inventory-management` and one blog post
- [ ] Submit `sitemap.xml` in Google Search Console
