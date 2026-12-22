# thecliniqai.com

The marketing website for The CliniQ AI. Built with [Astro](https://astro.build) as a static site, with one serverless function for the lead form. It is kept separate from the app.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Change a price, phone number or trial length

Every business fact lives in **`src/site.config.ts`**: price, GST, trial days, phone, emails, address, GSTIN, the brand line and the FAQ.
The pages, footer, structured data (JSON-LD) and `llms.txt` / `llms-full.txt` all read from it. Change it once and rebuild.

Keep it in step with platform admin and the app's `/legal` pages.

### Launch switches

In `site.config.ts`, `launch`:

- `signupLive: true` changes the main button everywhere from "Book a demo" to "Start free trial" (links to `app.thecliniqai.com/signup`).
- `demoLive: true` changes the secondary button to "Try the live demo" (links to `demo.thecliniqai.com`).

## Structure

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per page: home, about, contact, privacy, terms, refunds, data-deletion, thank-you, 404, `llms.txt`, `llms-full.txt` |
| `src/components/home/` | Home page sections, in page order |
| `src/components/visuals/` | Illustrative product screens (HTML, made-up data). Swap for real screen recordings when demo.thecliniqai.com is live |
| `src/styles/global.css` | Design tokens (matched to the app), buttons, scroll-reveal motion |
| `public/brand/` | Logo SVGs (horizontal, stacked, wordmark, mark; colour, reversed and mono) |
| `api/lead.ts` | Vercel function: `POST /api/lead` creates a Lead in Zoho CRM |

## Deploy on Vercel

1. Import this repository as a new project in the Vercel team. The framework preset is **Astro**; no other settings are needed.
2. Add the environment variables below (Settings → Environment Variables).
3. Point `thecliniqai.com` and `www.thecliniqai.com` at the project (Settings → Domains).

`vercel.json` turns on clean URLs, so the old `about.html`-style links redirect to `/about`.

## Lead form → Zoho CRM

The demo, waitlist and contact forms post to `/api/lead`, which creates a **Lead** in Zoho CRM. Until the variables are set, the form shows the visitor a friendly error with the support email and phone.

1. In the [Zoho API Console](https://api-console.zoho.in), create a **Self Client**.
2. Generate a grant code with scope `ZohoCRM.modules.leads.CREATE`, and exchange it for a **refresh token**.
3. In Vercel, set:

   | Variable | Value |
   | --- | --- |
   | `ZOHO_CLIENT_ID` | from the Self Client |
   | `ZOHO_CLIENT_SECRET` | from the Self Client |
   | `ZOHO_REFRESH_TOKEN` | from step 2 |
   | `ZOHO_ACCOUNTS_URL` | optional, default `https://accounts.zoho.in` |
   | `ZOHO_API_URL` | optional, default `https://www.zohoapis.in` |

Each lead records the visitor's interest, message and consent (with a timestamp) in the Lead's Description, and Lead Source is set to "Website".
