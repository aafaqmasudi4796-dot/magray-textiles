# Magray Textiles — Production Setup Guide

This guide covers connecting **`magraytextiles.com`**, email delivery (**Resend**), durable enquiry storage (**Upstash Redis**), the authenticated **Admin Console (`/admin`)**, and **Google SEO integrations**.

---

## 1. Environment Variables (Vercel & Local `.env.local`)

Copy `.env.example` to `.env.local` locally and add the same values under **Vercel → Project → Settings → Environment Variables**:

| Variable | Required For | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, OG tags | `https://magraytextiles.com` (once domain is connected; use `https://magray-textiles.vercel.app` until then) |
| `RESEND_API_KEY` | Real enquiry email notifications | From Resend Dashboard → API Keys (`re_...`) |
| `RESEND_FROM_EMAIL` | Sender identity in emails | `Magray Textiles <enquiries@magraytextiles.com>` (requires verified domain in Resend) |
| `BUSINESS_ENQUIRY_EMAIL` | Receiving enquiry inbox | Default: `irshadsuhaib858@gmail.com` |
| `ADMIN_EMAIL` | `/admin` login | Authorised administrator email |
| `ADMIN_PASSWORD` | `/admin` login | Strong unique password (16+ chars recommended) |
| `ADMIN_SESSION_SECRET` | Signing `HttpOnly` admin cookie | Generate via `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `UPSTASH_REDIS_REST_URL` | Durable serverless enquiry storage | From Upstash Redis (Vercel Marketplace) |
| `UPSTASH_REDIS_REST_TOKEN` | Durable serverless enquiry storage | From Upstash Redis (Vercel Marketplace) |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 | Measurement ID (`G-XXXXXXXXXX`) — leave empty until created |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console tag | Verification token from Google Search Console |

> **Important:** Never commit `.env.local` or paste API keys into client components or chat logs.

---

## 2. Domain Purchase & Vercel Connection (`magraytextiles.com`)

1. **Purchase Domain**: Register `magraytextiles.com` via a registrar (e.g., Cloudflare Registrar, Porkbun, Namecheap, GoDaddy, or Vercel Domains).
2. **Add to Vercel**: Open **Vercel → magray-textiles → Settings → Domains** and add:
   - `magraytextiles.com`
   - `www.magraytextiles.com` (configure redirect from `www` → apex `magraytextiles.com`, or vice versa — keep `NEXT_PUBLIC_SITE_URL` matching your primary choice).
3. **DNS Records** (add at your DNS provider):
   - Apex (`@`): `A` record → `76.76.21.21` (confirm exact value shown in Vercel Domains screen).
   - `www`: `CNAME` record → `cname.vercel-dns.com`
4. **HTTPS / SSL**: Vercel automatically provisions and renews Let's Encrypt TLS certificates once DNS propagates.
5. **Update `NEXT_PUBLIC_SITE_URL`**: Set `NEXT_PUBLIC_SITE_URL=https://magraytextiles.com` and redeploy so `sitemap.xml`, `robots.txt`, canonicals, and Open Graph tags point to the live domain.

---

## 3. Professional Business Email & Resend Verification

1. **Business Inbox** (e.g., `enquiries@magraytextiles.com` or `info@magraytextiles.com`):
   - Set up **Google Workspace** or **Zoho Mail** and add their required `MX`, `TXT` (`SPF`), and `DKIM` records at your DNS registrar.
2. **Resend Domain Verification**:
   - Create an account at https://resend.com → **Domains → Add Domain** → `magraytextiles.com`.
   - Add the exact `DKIM` (`TXT`) and `SPF` (`MX` + `TXT` on `send` subdomain) records Resend provides.
   - Wait for status **Verified**, then create a restricted sending **API Key** (`RESEND_API_KEY`).
   - Set `RESEND_FROM_EMAIL="Magray Textiles <enquiries@magraytextiles.com>"` and `BUSINESS_ENQUIRY_EMAIL` to the inbox where you want enquiries delivered.
   - Also add a `DMARC` TXT record (`_dmarc.magraytextiles.com`): `v=DMARC1; p=quarantine; rua=mailto:enquiries@magraytextiles.com`

---

## 4. Durable Enquiry Storage for `/admin` (Upstash Redis)

Vercel Serverless Functions have an ephemeral filesystem. Without Redis:
- Locally (`next dev` / `next start`), enquiries save to `.data/enquiries.json` (gitignored).
- On Vercel, the store operates in **`memory-ephemeral`** mode until Upstash Redis is connected (and `/admin` displays an honest warning badge).

To enable durable storage on Vercel:
1. Go to **Vercel → Project → Storage / Integrations → Upstash Redis** and create a free database.
2. Confirm `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are injected into Production & Preview environments.
3. Redeploy. `/admin` will show **Storage: `upstash-redis`**.

---

## 5. Google Search Console, GA4 & Business Profile

1. **Google Search Console**:
   - Add Property (`https://magraytextiles.com`).
   - Choose **HTML tag** verification, copy the `content` value into `GOOGLE_SITE_VERIFICATION` on Vercel, redeploy, and click Verify.
   - Submit sitemap: `https://magraytextiles.com/sitemap.xml`.
2. **Google Analytics 4 (GA4)**:
   - Create a GA4 Web Data Stream for `https://magraytextiles.com`.
   - Set `NEXT_PUBLIC_GA_ID` (`G-XXXXXXXXXX`) on Vercel and redeploy.
3. **Google Business Profile**:
   - Claim/create profiles for **Barbar Shah, Srinagar (190001)** and **Lolab, Kupwara (193223)**.
   - Set the website URL to `https://magraytextiles.com`, phone `+91 7889330874`, hours `Mon–Sat 9:00 AM–7:00 PM IST`, and upload authentic showroom & textile photos.

---

## 6. Security Checklist Before Go-Live

- [ ] Strong unique `ADMIN_PASSWORD` and random 32-byte `ADMIN_SESSION_SECRET` configured in Vercel
- [ ] `RESEND_API_KEY` created with sending-only permission and domain verified
- [ ] Upstash Redis linked for durable enquiry persistence
- [ ] Verify `/admin` rejects wrong passwords and unauthenticated API calls (`GET /api/admin/enquiries` returns `401`)
- [ ] Verify `POST /api/enquiries` rejects spam honeypot submissions and rapid duplicates
- [ ] Confirm `robots.txt` disallows `/admin` and `/api/`
