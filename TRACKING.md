# Tracking setup

The site loads one thing: Google Tag Manager (GTM). Every other tag is added inside GTM, so you never need to change code to add or edit one.

## 1. Connect GTM

1. Create a container at tagmanager.google.com (type: Web) and copy the ID, which looks like `GTM-XXXXXXX`.
2. In Vercel, open Settings > Environment Variables, add `NEXT_PUBLIC_GTM_ID` with that ID, then redeploy.

Until this is set, `[GTM_ID]` stays a placeholder and no tracking loads.

## 2. Events the site sends

| Event | When it fires | Extra data |
|---|---|---|
| `generate_lead` | A form was sent and accepted | `service`, `page` |
| `whatsapp_click` | Any WhatsApp link to your number (not blog share buttons) | `page` |
| `phone_click` | A phone number was clicked | `page` |
| `email_click` | An email address was clicked | `page` |

## 3. Create these in GTM

**Variables** (Variables > New > Data Layer Variable): `service` and `page`.

**Triggers** (Triggers > New > Custom Event): one for each event name in the table above.

**Tags**

| Tag | Type in GTM | ID | Trigger |
|---|---|---|---|
| Google Analytics 4 | Google Tag | `[GA4_MEASUREMENT_ID]` | Initialization - All Pages |
| GA4 events | Google Analytics: GA4 Event, event name `{{Event}}`, parameters `service` and `page` | same as above | All four custom events |
| Meta Pixel | Meta Pixel template from the gallery | `[META_PIXEL_ID]` | All Pages for PageView; `generate_lead` for Lead |
| LinkedIn Insight | LinkedIn Insight Tag 2.0 template | `[LINKEDIN_PARTNER_ID]` | All Pages; add a conversion on `generate_lead` |
| Google Ads conversion | Google Ads Conversion Tracking, plus a Conversion Linker tag on All Pages | `[GOOGLE_ADS_CONVERSION_ID]` | `generate_lead` |

Then, in GA4 under Admin > Key events, mark `generate_lead` as a key event.

**Count each lead once.** Use either `generate_lead` or a page view of `/thank-you` as your conversion, not both. `generate_lead` is better: it fires only after a real submission.

## 4. Campaign tags (UTMs)

`utm_source`, `utm_medium` and `utm_campaign` are remembered for the whole visit and sent with every form, even if the visitor looks at other pages first.

Example ad link: `https://arboreallabs.com/free-workflow-audit?utm_source=google&utm_medium=cpc&utm_campaign=ims-mumbai`

## 5. Test before you publish

1. In GTM, click Preview and enter your site address.
2. Click the WhatsApp button, a phone number and an email link. Each event should appear on the left.
3. Send a test form. You should see `generate_lead`, then land on `/thank-you`.
4. Publish the container.
