/**
 * Vercel serverless function: POST /api/lead
 *
 * Receives demo / waitlist / contact enquiries from the website and creates a
 * Lead in Zoho CRM (India data centre by default).
 *
 * Required environment variables (Vercel → Settings → Environment Variables):
 *   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN
 * Optional:
 *   ZOHO_ACCOUNTS_URL (default https://accounts.zoho.in)
 *   ZOHO_API_URL      (default https://www.zohoapis.in)
 *
 * The refresh token needs the scope ZohoCRM.modules.leads.CREATE.
 */

type Lead = {
  name?: string;
  clinic?: string;
  phone?: string;
  email?: string;
  city?: string;
  topic?: string;
  message?: string;
  consent?: string;
  website?: string; // honeypot
  page?: string;
};

const TOPICS: Record<string, string> = {
  demo: 'Book a demo',
  waitlist: 'AI Receptionist waitlist',
  question: 'Pricing or features question',
  support: 'Account help',
};

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '';

let cachedToken: { value: string; expires: number } | null = null;

async function accessToken(): Promise<string> {
  if (cachedToken && cachedToken.expires > Date.now() + 60_000) return cachedToken.value;
  const base = process.env.ZOHO_ACCOUNTS_URL || 'https://accounts.zoho.in';
  const body = new URLSearchParams({
    refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
    client_id: process.env.ZOHO_CLIENT_ID!,
    client_secret: process.env.ZOHO_CLIENT_SECRET!,
    grant_type: 'refresh_token',
  });
  const res = await fetch(`${base}/oauth/v2/token`, { method: 'POST', body });
  const json = (await res.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!res.ok || !json.access_token) throw new Error(`zoho_token_${json.error ?? res.status}`);
  cachedToken = { value: json.access_token, expires: Date.now() + (json.expires_in ?? 3600) * 1000 };
  return json.access_token;
}

async function readBody(req: any): Promise<Lead> {
  if (req.body && typeof req.body === 'object') return req.body as Lead;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return Object.fromEntries(new URLSearchParams(req.body)); }
  }
  return {};
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }

  const wantsJson = String(req.headers['accept'] || '').includes('application/json');
  const done = (status: number, payload: Record<string, unknown>) => {
    if (wantsJson) return res.status(status).json(payload);
    // No-JS fallback: send the visitor to a friendly page.
    res.setHeader('Location', status < 300 ? '/thank-you' : '/contact?error=1#enquiry');
    return res.status(303).end();
  };

  const raw = await readBody(req);

  // Bots fill the hidden field. Pretend success.
  if (clean(raw.website, 200)) return done(200, { ok: true });

  const lead = {
    name: clean(raw.name, 120),
    clinic: clean(raw.clinic, 160),
    phone: clean(raw.phone, 20),
    email: clean(raw.email, 160),
    city: clean(raw.city, 80),
    topic: TOPICS[clean(raw.topic, 20)] ? clean(raw.topic, 20) : 'demo',
    message: clean(raw.message, 2000),
    page: clean(raw.page, 200),
  };

  // Indian mobile: 10 digits starting 6-9. Accept +91 / 91 / 0 prefixes, spaces and dashes.
  let digits = lead.phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (lead.name.length < 2 || !/^[6-9]\d{9}$/.test(digits)) return done(400, { ok: false, error: 'invalid' });
  lead.phone = `+91${digits}`;
  if (lead.email && !/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(lead.email)) return done(400, { ok: false, error: 'invalid_email' });
  if (raw.consent !== 'yes') return done(400, { ok: false, error: 'consent_required' });

  if (!process.env.ZOHO_CLIENT_ID || !process.env.ZOHO_CLIENT_SECRET || !process.env.ZOHO_REFRESH_TOKEN) {
    console.error('lead: Zoho CRM is not configured');
    return done(503, { ok: false, error: 'not_configured' });
  }

  const consentAt = new Date().toISOString();
  const [first, ...rest] = lead.name.split(/\s+/);
  const record = {
    First_Name: rest.length ? first : undefined,
    Last_Name: rest.length ? rest.join(' ') : first,
    Company: lead.clinic || lead.name,
    Phone: lead.phone,
    Mobile: lead.phone,
    Email: lead.email || undefined,
    City: lead.city || undefined,
    Country: 'India',
    Lead_Source: 'Website',
    Description: [
      `Interest: ${TOPICS[lead.topic]}`,
      lead.message && `Message: ${lead.message}`,
      `Consent to be contacted: yes, given ${consentAt} on ${lead.page || 'website'}`,
    ].filter(Boolean).join('\n'),
  };

  try {
    const token = await accessToken();
    const api = process.env.ZOHO_API_URL || 'https://www.zohoapis.in';
    const r = await fetch(`${api}/crm/v8/Leads`, {
      method: 'POST',
      headers: { Authorization: `Zoho-oauthtoken ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [record], trigger: ['workflow'] }),
    });
    if (!r.ok) {
      console.error('lead: Zoho CRM error', r.status, await r.text());
      return done(502, { ok: false, error: 'crm_error' });
    }
    return done(200, { ok: true });
  } catch (err) {
    console.error('lead: failed', err);
    return done(502, { ok: false, error: 'crm_error' });
  }
}
