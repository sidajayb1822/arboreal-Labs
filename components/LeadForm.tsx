'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SERVICES, TEAM_SIZES, normalisePhone, validateLead, type Lead, type LeadErrors, type Service } from '@/lib/lead';
import { readUtm, trackThen } from '@/lib/tracking';
import { site } from '@/lib/site';

const FORMSUBMIT = `https://formsubmit.co/ajax/${site.email}`;
const isLocal = () => ['localhost', '127.0.0.1'].includes(location.hostname);

/** The browser sends the email copy through FormSubmit (as the old site did) when the server has no email key. */
async function emailLead(lead: Lead): Promise<boolean> {
  if (isLocal()) return true; // never email real people from a test machine
  try {
    const res = await fetch(FORMSUBMIT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `New lead: ${lead.company} (${lead.service || 'Website enquiry'})`,
        Name: lead.name, Company: lead.company, Phone: lead.phone, Email: lead.email || '-', 'What do you need': lead.service || '-', 'Team size': lead.teamSize || '-',
        Page: lead.page, 'Came from': lead.from || '-', utm_source: lead.utm_source || '-', utm_medium: lead.utm_medium || '-', utm_campaign: lead.utm_campaign || '-',
      }),
    });
    const json = await res.json();
    return json.success === true || json.success === 'true';
  } catch { return false; }
}

export function LeadForm({ service = '', submitLabel = 'Book my free audit' }: { service?: Service | ''; submitLabel?: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [need, setNeed] = useState<string>(service);
  const [hidden, setHidden] = useState({ utm_source: '', utm_medium: '', utm_campaign: '', page: '', from: '' });

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setHidden({ ...readUtm(), page: location.href.slice(0, 500), from: (q.get('from') || '').replace(/[^a-z0-9-]/gi, '').slice(0, 80) });
    // Links from the old site used ?interest=software|websites
    const preset = ({ software: 'Other custom software', websites: 'New website' } as Record<string, string>)[q.get('interest') || ''];
    if (preset && !service) setNeed(preset);
  }, [service]);

  // On phones the floating WhatsApp button and Sprout would cover the fields, so they step aside while the form is behind them (app/phone.css).
  useEffect(() => {
    const root = document.documentElement;
    const seen = new IntersectionObserver(([e]) => root.classList.toggle('form-near', e.isIntersecting), { rootMargin: '-65% 0px 0px 0px' });
    if (form.current) seen.observe(form.current);
    return () => { seen.disconnect(); root.classList.remove('form-near'); };
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending' || status === 'sent') return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const lead: Lead = { name: data.name.trim(), company: data.company.trim(), phone: data.phone, email: data.email.trim(), service: data.service || '', teamSize: data.teamSize || '', ...hidden };
    const found = validateLead(lead);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus(); return; }
    lead.phone = normalisePhone(lead.phone)!;

    setStatus('sending');
    const finish = () => { location.href = '/thank-you'; };
    if (data.website) { setStatus('sent'); return finish(); } // honeypot filled: a bot, so send nothing

    // The lead counts as received if at least one channel (server email, CRM or FormSubmit) accepted it.
    const api = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) })
      .then(async (r) => (r.ok ? ((await r.json()) as { emailed: boolean; crm: boolean }) : { emailed: false, crm: false }))
      .catch(() => ({ emailed: false, crm: false }));
    const emailed = api.emailed || (await emailLead(lead));
    if (!emailed && !api.crm) { setStatus('failed'); return; }

    setStatus('sent');
    trackThen({ event: 'generate_lead', service: lead.service || 'Not specified', page: location.pathname }, finish);
  }

  const field = (name: 'name' | 'company' | 'phone' | 'email', label: string, props: Record<string, string>, required = true) => (
    <div className="lead-field">
      <label htmlFor={`lead-${name}`}>{label}{required ? <span aria-hidden="true"> *</span> : <small> (optional)</small>}</label>
      <input id={`lead-${name}`} name={name} required={required} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `lead-${name}-error` : undefined}
        onChange={() => errors[name] && setErrors({ ...errors, [name]: undefined })} {...props} />
      {errors[name] && <p className="lead-error" id={`lead-${name}-error`}>{errors[name]}</p>}
    </div>
  );

  return (
    <form id="contact-form" ref={form} className="lead-form glass-panel" onSubmit={onSubmit} noValidate>
      <div className="grid-2">
        {field('name', 'Name', { type: 'text', autoComplete: 'name' })}
        {field('company', 'Company', { type: 'text', autoComplete: 'organization' })}
        {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '98765 43210' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' }, false)}
        <div className="lead-field">
          <label htmlFor="lead-service">What do you need?</label>
          <select id="lead-service" name="service" value={need} onChange={(e) => setNeed(e.target.value)}>
            <option value="">Choose one</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="lead-field">
          <label htmlFor="lead-team">Team size</label>
          <select id="lead-team" name="teamSize" defaultValue="">
            <option value="">Choose one</option>
            {TEAM_SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} readOnly />)}
      <div className="hp" aria-hidden="true"><label htmlFor="lead-website">Website</label><input id="lead-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button id="submit-btn" type="submit" className="btn-primary" disabled={status === 'sending' || status === 'sent'}>
        {status === 'sending' ? 'Sending…' : status === 'sent' ? '✓ Sent' : submitLabel}
      </button>
      <p className="lead-note" role="status">{status === 'sent' ? 'Thanks! Taking you to the next step…' : 'No spam. We only use your details to reply.'}</p>
      {status === 'failed' && (
        <p className="lead-error lead-failed" role="alert">
          Sorry, that did not go through. Please try again, or reach us on <a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a> or at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  );
}
