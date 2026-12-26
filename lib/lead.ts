// Shared by the form (browser) and /api/lead (server), so both apply the same rules.
export const SERVICES = ['Inventory system', 'CRM', 'Other custom software', 'New website', 'Not sure yet'] as const;
export const TEAM_SIZES = ['1–10', '11–50', '51–200', '200+'] as const;
export type Service = (typeof SERVICES)[number];

export type Lead = {
  name: string; company: string; phone: string; email: string; service: string; teamSize: string;
  utm_source: string; utm_medium: string; utm_campaign: string; page: string; from: string;
};
export type LeadErrors = Partial<Record<'name' | 'company' | 'phone' | 'email', string>>;

/** Returns +91XXXXXXXXXX, or null if it is not an Indian mobile or landline number. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s().-]/g, '');
  const match = digits.match(/^(?:\+91|0091|91|0)?([2-9]\d{9})$/);
  return match ? `+91${match[1]}` : null;
}

export function validateLead(lead: Pick<Lead, 'name' | 'company' | 'phone' | 'email'>): LeadErrors {
  const errors: LeadErrors = {};
  if (!lead.name.trim()) errors.name = 'Please enter your name.';
  if (!lead.company.trim()) errors.company = 'Please enter your company name.';
  if (!normalisePhone(lead.phone)) errors.phone = 'Please enter a 10-digit Indian phone number.';
  if (lead.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email.trim())) errors.email = 'Please check this email address.';
  return errors;
}
