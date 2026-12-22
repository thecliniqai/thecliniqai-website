/**
 * Single source of truth for every business fact on the site.
 *
 * Every page, the structured data, the footer and llms.txt read from here.
 * Change a price, phone number or trial length in ONE place.
 * Keep this in step with the app (platform admin + the app's /legal pages).
 */

const priceMonthly = 1499;
const gstRate = 0.18;

export const site = {
  url: 'https://thecliniqai.com',
  name: 'The CliniQ AI',
  tagline: 'Clinic software that works the way Indian doctors do.',
  description:
    'Clinic software for independent clinics in India: fast consults, prescriptions on your letterhead, patient updates on WhatsApp, and one flat price for your whole team.',

  /**
   * Launch switches. Flip to `true` once production sign-up / the demo
   * environment are live — the main buttons change everywhere.
   */
  launch: {
    signupLive: false,
    demoLive: false,
  },

  links: {
    signup: 'https://app.thecliniqai.com/signup',
    demo: 'https://demo.thecliniqai.com',
    appLegal: 'https://app.thecliniqai.com/legal',
  },

  pricing: {
    currency: 'INR',
    priceMonthly,
    gstRate,
    priceMonthlyInclGst: Math.round(priceMonthly * (1 + gstRate) * 100) / 100,
    trialDays: 14,
    mandateCheck: 5, // refundable ₹ check when setting up AutoPay
  },

  company: {
    legalName: 'Samar AI Solutions Private Limited',
    brand: 'The CliniQ AI',
    gstin: '27ABVCS4576L1Z9',
    address: {
      lines: ['190/191, A3-703, Sucasa Complex', 'Datta Mandir Road, Wakad'],
      city: 'Pune',
      region: 'Maharashtra',
      postalCode: '411057',
      country: 'India',
      countryCode: 'IN',
    },
    hosting: 'India (Mumbai)',
    hostingCity: 'Mumbai',
  },

  contact: {
    phone: '+91 79725 79897',
    phoneE164: '+917972579897',
    supportEmail: 'support@thecliniqai.com',
    grievanceEmail: 'grievance@thecliniqai.com',
    grievanceOfficer: 'Amol',
  },
} as const;

/** Required wording, used in the footer, Contact, About and legal pages. */
export const brandLine = `${site.company.brand} is a brand owned and operated by ${site.company.legalName}.`;

export const fmtINR = (n: number) =>
  '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const priceLabel = `${fmtINR(site.pricing.priceMonthly)}`;
export const priceInclGstLabel = fmtINR(site.pricing.priceMonthlyInclGst);
export const addressOneLine = [
  ...site.company.address.lines,
  `${site.company.address.city} ${site.company.address.postalCode}`,
  site.company.address.region,
  site.company.address.country,
].join(', ');

/** Primary call to action, driven by the launch switches. */
export const primaryCta = site.launch.signupLive
  ? { label: 'Start free trial', href: site.links.signup, external: true }
  : { label: 'Book a demo', href: '/contact?topic=demo#enquiry', external: false };

export const secondaryCta = site.launch.demoLive
  ? { label: 'Try the live demo', href: site.links.demo, external: true }
  : { label: 'See pricing', href: '/#pricing', external: false };

/** FAQ lives here so the page and the FAQPage structured data never drift. */
export const faqs: { q: string; a: string }[] = [
  {
    q: `What does ${priceLabel} a month include?`,
    a: `Everything: appointments and walk-ins, patient records, prescriptions on your letterhead, Smart Assist, lab reports, WhatsApp messages to patients, billing and collections, and referrals. One price per clinic, plus 18% GST (${priceInclGstLabel} in total). There is no limit on patients or records.`,
  },
  {
    q: 'Do I pay extra for more doctors or staff?',
    a: 'No. Add your partner doctors, visiting consultants, receptionists and nurses at no extra cost. Each person gets their own login and sees only what their role needs.',
  },
  {
    q: `How does the ${site.pricing.trialDays}-day free trial work?`,
    a: `Sign up and set up UPI AutoPay or a card mandate. It takes about a minute, and includes a ₹${site.pricing.mandateCheck} check that is refunded. Nothing else is charged until your trial ends, and you can cancel before then at no cost.`,
  },
  {
    q: 'What happens when my trial ends?',
    a: `Your first monthly payment of ${priceLabel} + GST is collected through AutoPay and your clinic carries on without interruption. You receive a GST invoice for every payment.`,
  },
  {
    q: 'What if an AutoPay payment fails?',
    a: 'You get a grace period and a payment page to pay another way. Your clinic is never locked out without warning.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. The clinic owner can cancel during the trial or afterwards. Access continues until the end of the period you have paid for. There is no refund for a part month.',
  },
  {
    q: 'Do patients need to install an app?',
    a: 'No. Patients get messages on WhatsApp. Prescriptions, receipts and lab reports open from a secure link that expires, with no app and no login.',
  },
  {
    q: 'Does the software prescribe medicines?',
    a: 'Never. Smart Assist suggests from your own past consults, and the doctor reviews and approves everything. It is an administrative tool, not clinical advice.',
  },
  {
    q: 'Can I take my data with me?',
    a: 'Yes. The clinic owner can download all clinic data at any time, and you can export a medical summary for any patient.',
  },
  {
    q: 'Where is our data stored?',
    a: `In ${site.company.hosting}. Each clinic’s data is kept separate from every other clinic’s, patient consent is recorded, and we never sell or share health data.`,
  },
  {
    q: 'Which devices does it work on?',
    a: 'Any modern browser on a phone, tablet, laptop or desktop. You can also install it like an app on your phone or computer.',
  },
  {
    q: 'Is the AI Receptionist available?',
    a: 'Not yet. It is a phone add-on we are building. Join the waitlist and we will tell you when it is ready.',
  },
];
