import { NextResponse } from 'next/server';
import { normalisePhone, validateLead, type Lead } from '@/lib/lead';
import { site } from '@/lib/site';

// Receives every form submission, copies it to the Batcave CRM and (when RESEND_API_KEY is set) emails the founders.
const FIELDS = ['name', 'company', 'phone', 'email', 'service', 'teamSize', 'utm_source', 'utm_medium', 'utm_campaign', 'page', 'from'] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  if (body.website) return NextResponse.json({ emailed: false, crm: false }); // honeypot
  const lead = Object.fromEntries(FIELDS.map((k) => [k, String(body[k] ?? '').trim().slice(0, 500)])) as Lead;
  const errors = validateLead(lead);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });
  lead.phone = normalisePhone(lead.phone)!;

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 64) || null;
  const [emailed, crm] = await Promise.all([attempt('email', () => sendEmail(lead)), attempt('CRM', () => sendToCrm(lead, ip))]);
  return NextResponse.json({ emailed, crm });
}

/** One channel failing must never stop the other, and must leave a trace in the server logs. */
async function attempt(channel: string, send: () => Promise<Response | null>): Promise<boolean> {
  try {
    const res = await send();
    if (!res) return false; // not configured
    if (!res.ok) console.error(`Lead ${channel} delivery failed: HTTP ${res.status}`);
    return res.ok;
  } catch (err) {
    console.error(`Lead ${channel} delivery failed:`, err instanceof Error ? err.message : err);
    return false;
  }
}

const post = (url: string, body: unknown, headers: Record<string, string> = {}) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(6000) });

// The Batcave CRM. The publishable key is safe to ship; the secret is set only in Vercel's environment settings.
const CRM_URL = 'https://zzvqhgvbcbtbmmqxbqla.supabase.co/rest/v1/rpc/submit_website_lead';
const CRM_KEY = 'sb_publishable_SAr0-xAssGDCbkwLuMbTyg_vL7IZXL4';
// Batcave accepts only its own list of interests; the visitor's exact choice goes into the message.
const interestFor = (service: string) => (service === 'New website' ? 'Web Development' : !service || service === 'Not sure yet' ? 'General Consultation' : 'Custom Solutions');

async function sendToCrm(lead: Lead, ip: string | null) {
  const secret = process.env.BATCAVE_LEAD_SECRET;
  if (!secret) { console.warn('BATCAVE_LEAD_SECRET is not set; the lead was not copied to Batcave'); return null; }
  const utm = [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(' / ');
  const message = [['Needs', lead.service], ['Team size', lead.teamSize], ['Page', lead.page], ['Came from', lead.from], ['Campaign', utm]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  const res = await post(CRM_URL, {
    p_secret: secret, p_name: lead.name.slice(0, 100), p_company: lead.company.slice(0, 150), p_email: lead.email.slice(0, 254) || null, p_phone: lead.phone,
    p_interest: interestFor(lead.service), p_message: message.slice(0, 2000) || null, p_client_ip: ip,
  }, { apikey: CRM_KEY });
  // Batcave can answer 200 and still refuse the lead. Log its error code only, never the visitor's details.
  const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (res.ok && out?.ok === true) return res;
  throw new Error(`HTTP ${res.status}, ${out?.error || 'no error code'}`);
}

async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY, from = process.env.LEAD_FROM_EMAIL;
  if (!key || !from) return null; // the browser sends it through FormSubmit instead
  return post('https://api.resend.com/emails', {
    from, to: site.email, ...(lead.email && { reply_to: lead.email }),
    subject: `New lead: ${lead.company} (${lead.service || 'Website enquiry'})`.replace(/[\r\n]+/g, ' '),
    text: FIELDS.map((k) => `${k}: ${lead[k] || '-'}`).join('\n'),
  }, { Authorization: `Bearer ${key}` });
}
