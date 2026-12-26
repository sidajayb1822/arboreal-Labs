// Business details and launch settings. Values in [BRACKETS] are placeholders: see PLACEHOLDERS.md.
export const site = {
  name: 'Arboreal Labs',
  url: 'https://arboreallabs.com',
  email: 'founders@arboreallabs.com',
  phone: '+91 96199 41750',
  phoneHref: 'tel:+919619941750',
  whatsapp: 'https://wa.me/919619941750?text=Hi%20Arboreal%20Labs%2C%20I%27m%20interested%20in%20',
  address: { street: '3/1102 Challengers, Thakur Village, Kandivali', city: 'Mumbai', region: 'Maharashtra', country: 'India' },
  social: {
    linkedin: 'https://www.linkedin.com/company/arboreal-labs',
    x: 'https://x.com/arboreallabs',
    instagram: 'https://www.instagram.com/arboreallabs/',
  },
  logo: '/assets/images/Arboreal%20logo/Light%20whole%20logo.png',

  gtmId: process.env.NEXT_PUBLIC_GTM_ID || '[GTM_ID]',
  demoVideoId: process.env.NEXT_PUBLIC_DEMO_VIDEO_ID || '[DEMO_VIDEO_EMBED: EV battery manufacturer IMS walkthrough]',

  // schema.org format, e.g. 'Mo-Sa 10:00-19:00'. Left out of the schema until it is filled in.
  hours: '[HOURS]',
};

export const isSet = (value: string) => Boolean(value) && !value.startsWith('[');
export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region}, ${site.address.country}`;
export const AUDIT = '/free-workflow-audit';
export const TEARDOWN = '/free-website-teardown';
