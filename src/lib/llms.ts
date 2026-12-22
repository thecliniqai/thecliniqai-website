import { site, faqs, priceLabel, priceInclGstLabel, addressOneLine, brandLine } from '../site.config';

const c = site.contact;

export const summary = () => `# ${site.name}

> Clinic software for independent clinics in India: fast consults, prescriptions on the clinic's letterhead, patient messages on WhatsApp, and one flat price per clinic for the whole team.

${brandLine}

## Key facts
- Price: ${priceLabel} per clinic per month + 18% GST (${priceInclGstLabel} including GST). Billed monthly. No annual plan.
- Unlimited doctor and staff logins. No per-doctor fees. No limit on patients or records.
- Free trial: ${site.pricing.trialDays} days. Starting it requires a UPI AutoPay or card mandate, with a ₹${site.pricing.mandateCheck} verification charge that is refunded. Nothing else is charged until the trial ends.
- Cancel anytime. Access continues to the end of the paid period. No refund for a part month.
- Data is hosted in ${site.company.hosting}. Each clinic's data is isolated. Built for India's DPDP Act (not a certification).
- Works in any modern browser and can be installed on phones, tablets and computers.

## Main features
- Today board: appointments, walk-ins, waitlist and queue in one view.
- Patient records: history, chronic diagnoses, allergies, vitals trends, uploaded documents.
- Smart Assist (in every plan): suggestions ordered by the doctor's own past consults, one-tap favourite prescriptions, allergy warnings, shorthand in the command bar (od, bd, tds, hs), suggested follow-up dates, patient snapshot, duplicate-patient warning, best free slot. It does not use an outside AI model.
- Prescriptions: Indian drug database, letterhead PDF in A4 or A5, "Electronically signed by Dr ..." stamp or the doctor's own signature (captured on a phone via QR code).
- WhatsApp messages to patients (12 Meta-approved templates), with a Confirm button, a self-reschedule link, and secure expiring links for prescriptions, receipts and lab reports. Patients need no app or login.
- Lab reports, referrals, billing and collections (cash, UPI, card, balances due, receipts, registers).
- Roles: owner, admin, doctor, receptionist, nurse.
- Data export: the owner can download all clinic data.

## Not available
- No SMS messages, no waiting-room token display screen, no public API, no drug-interaction checking (allergy warnings only).
- AI Receptionist (phone add-on): coming soon, not available yet. Waitlist only.

## Links
- Home: ${site.url}/
- Pricing: ${site.url}/#pricing
- About: ${site.url}/about
- Contact / book a demo: ${site.url}/contact
- Privacy: ${site.url}/privacy
- Terms: ${site.url}/terms
- Refunds and cancellation: ${site.url}/refunds
- Full details: ${site.url}/llms-full.txt

## Contact
- Support: ${c.supportEmail}, ${c.phone}
- Grievance Officer: ${c.grievanceOfficer}, ${c.grievanceEmail}
- ${site.company.legalName}, ${addressOneLine}. GSTIN ${site.company.gstin}.
`;

export const full = () => `${summary()}
## Who it is for
Solo doctors, family physicians, paediatricians, gynaecologists and other independent outpatient clinics in India, and their front-desk staff and nurses.

## Safety
${site.name} is an administrative tool and does not give clinical advice. Smart Assist only suggests; the doctor reviews and approves every diagnosis and prescription. Nothing is prescribed or sent without the doctor's approval.

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
