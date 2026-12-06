# TechnSyntax Hosting, Domain & Launch Guide

## 1. Mailbox Setup (`info@technsyntax.site`)
If `info@technsyntax.site` is not set up yet:
1. Choose a business mail host: **Zoho Mail** (free tier for 1 domain), **Google Workspace**, or **Cloudflare Email Routing + SMTP** (e.g. Resend / Postmark / Zoho SMTP for outbound).
2. At your domain registrar DNS, add:
   - **MX records** from your mail host
   - **SPF (`TXT` on `@`)**: e.g. `v=spf1 include:zoho.in ~all` (or `_spf.google.com`)
   - **DKIM (`TXT`)**: paste the selector key provided by your mail host
   - **DMARC (`TXT` on `_dmarc`)**: `v=DMARC1; p=quarantine; rua=mailto:info@technsyntax.site`
3. Send a test email to confirm outbound confirmations do not land in spam.

## 2. Hosting Deployment (Cloudflare Pages, Vercel, or Netlify)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** `20+` (tested on Node 26)
- **Environment variables:** Add `PUBLIC_N8N_CHAT_WEBHOOK`, `PUBLIC_N8N_LEAD_WEBHOOK`, optional `PUBLIC_FORM_FALLBACK_ENDPOINT` / `PUBLIC_WEB3FORMS_KEY`, and `PUBLIC_PLAUSIBLE_DOMAIN` or `PUBLIC_GA4_ID` in the hosting dashboard. Never commit secrets to Git.

## 3. Domain & DNS (`technsyntax.site`)
- **Cloudflare Pages / Netlify / Vercel apex (`@`):** Add the `A` / `ALIAS` / `CNAME` records shown in your host's Domains screen.
- **`www` redirect to non-`www`:**
  - Add a `CNAME` for `www` pointing to your host's target (`cname.vercel-dns.com` or `<project>.pages.dev`).
  - `vercel.json` already configures a permanent 308 redirect from `www.technsyntax.site` to `https://technsyntax.site`. On Cloudflare Pages, add a single Redirect Rule (`www.technsyntax.site/*` -> `https://technsyntax.site/$1`, 301).
- Enable **Always Use HTTPS** / automatic TLS certificate once DNS propagates.

## 4. Launch Order Checklist
1. Prepare GitHub repo, hosting account, n8n (Cloud or Docker VPS), Cal.com/Calendly, analytics, and AI model API key.
2. Create `info@technsyntax.site` + verify SPF, DKIM, and DMARC.
3. Import the 4 workflows in `n8n/`, add credentials, test with `n8n/sample-payloads.json`, and activate them.
4. Add environment variables in your hosting dashboard.
5. Deploy preview URL and test every page, form, chatbot, WhatsApp link, booking link, and images on 360px/768px/1280px.
6. Run Lighthouse (mobile & desktop) and link check.
7. Connect `technsyntax.site` DNS records, enable HTTPS, and enable `www` -> apex redirect.
8. Switch webhook URLs to production, submit `https://technsyntax.site/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
9. Send one real test lead via Chatbot and one via Inquiry Form; verify Sheet row, founder email, WhatsApp alert, and lead confirmation email arrive.
10. Monitor n8n executions for 48 hours and review hero A/B variants (`/?headline=a` vs `/?headline=b`) weekly.
