import type { Faq } from './content';

const COST: Faq = { q: 'What does it cost?', a: 'Every system is built around your process, so we give you a quote after a free workflow audit.' };
const DATA: Faq = { q: 'Who owns the data?', a: 'You do. Your data is yours, you can export it at any time, and you are never locked in.' };
const CHANGE: Faq = { q: 'What if our process changes later?', a: 'We stay on after launch to update and improve the system as your business grows. It is a fully managed service, so there is no code for your team to look after.' };
const TALLY: Faq = { q: 'Can it work with Tally?', a: 'Tell us how you use Tally during the free audit. We will look at what should move between the two systems and confirm what is possible before we quote. We have already built a tool that reads live data from a client’s existing ERP without changing it.' };

export const inventoryFaqs: Faq[] = [
  { q: 'How long does it take?', a: 'Most systems are ready to use in 4 to 10 weeks, and you see progress every week. Manufacturing setups with multi-level parts lists and production planning can take longer. We give you a timeline after the free audit.' },
  TALLY,
  { q: 'Can my team use it on mobile?', a: 'Yes. The shop floor view is designed for touch screens, so operators can see their work orders, scan parts, log scrap and complete quality checks at the bench. Tell us which devices your team uses and we will plan around them.' },
  DATA, COST, CHANGE,
];

export const crmFaqs: Faq[] = [
  { q: 'How long does it take to set up?', a: 'Most custom systems are ready to use in 4 to 10 weeks, and you see progress every week. We give you a timeline after the free audit.' },
  { q: 'Can the stages match how we sell?', a: 'Yes. The pipeline shown here follows site surveys, offers, purchase requisitions and orders because that is how this client sells. Yours is mapped to your own steps.' },
  { q: 'Who owns the data?', a: 'You do. In this system everything is stored in the client’s own Google Sheet, so it can be opened, backed up or analysed at any time.' },
  COST, CHANGE,
];

export const dealFaqs: Faq[] = [
  { q: 'Is this only for investment banks?', a: 'No. It suits advisory firms, venture studios, accelerators and any firm with a referral partner network that manages deals or client projects.' },
  { q: 'Can each person see only what they should?', a: 'Yes. Seven roles, from founder to partner, each get their own view, and the rules are enforced in the database itself.' },
  { q: 'Do founders and clients need an account?', a: 'No. They get private links that show exactly what they need and nothing more.' },
  COST, CHANGE,
];

export const varianceFaqs: Faq[] = [
  { q: 'Does it change anything in our ERP?', a: 'No. It only reads rates from your existing ERP database. Nothing in your live system is changed.' },
  { q: 'Can it use our own pricing rules?', a: 'Yes. All nine pricing formulas can be edited, and you can add an override for a single customer.' },
  { q: 'What files can we check?', a: 'Quotation and sales order spreadsheets. Orders with many designs open with one tab per design.' },
  { q: 'What do we need to run it?', a: 'A Windows PC that can connect to your ERP database. It installs from a single file.' },
  { q: 'What does it cost?', a: 'We quote after a free workflow audit, once we have seen your rate charts and how your ERP stores them.' },
];
