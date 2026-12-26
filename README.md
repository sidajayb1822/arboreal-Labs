# Arboreal Labs website

Next.js (App Router), Tailwind CSS and React. Every page is static; the only server code is `/api/lead`.

## Run it

```bash
npm install
npm run dev              # http://localhost:3000
npm run build && npm start
npm run check            # with the site running: checks URLs, titles, schema, links and images
npm run placeholders     # refreshes PLACEHOLDERS.md
npm run icons            # run after using a new Phosphor icon
```

Settings are listed in `.env.example`.

## Where things are

| Path | What it holds |
|---|---|
| `content/` | Page and blog copy as HTML, carried over from the original site. `<!-- slot:name -->` marks where a component goes |
| `app/(site)/` | Pages with the full header and footer |
| `app/(landing)/` | The two ad landing pages (logo only) |
| `components/` | Header, footer, form, proof strip, FAQs and other shared blocks |
| `lib/site.ts` | Phone, email, address |
| `lib/seo.ts` | Title and description of every page. Adding a page here also adds it to the sitemap |
| `lib/faqs.ts` | FAQs for the product pages (the schema is built from the same text) |
| `app/brand.css`, `public/assets/js/` | The original site's styles and animations |

## How a lead travels

1. The form checks the fields, then sends them to `/api/lead`.
2. The server copies the lead to the Batcave CRM when `BATCAVE_LEAD_SECRET` is set, and emails it if `RESEND_API_KEY` and `LEAD_FROM_EMAIL` are set.
3. If the server did not send the email, the browser sends it through FormSubmit, as the old site did.
4. If nothing accepted the lead, the visitor sees an error with WhatsApp and email links. Failures are written to the Vercel logs.

On `localhost` no email is sent.

## Add a blog post

Add one JSON file to `content/posts/`. Everything else (page, cover, card, sitemap, RSS) is made from it. The format, the writing rules and the topic list are in `content/posts/README.md`. `npm run check:posts` tests it, and `npm run build` refuses to build if an article breaks a rule.

The eight original articles are HTML files in `content/blog/`.
