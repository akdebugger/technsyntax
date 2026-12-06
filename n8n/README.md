# TechnSyntax n8n Setup, Credentials & Hosting Guide

## 1. Deliverables Included
- `workflow-1-chat-assistant.json` — AI chat assistant (`POST /chat`) with session memory & `save_lead` tool
- `workflow-2-lead-intake.json` — Lead normalization, email dedupe, Hot/Warm/Cold scoring, Google Sheets upsert, founder email + WhatsApp alert, confirmation email + checklist delivery
- `workflow-3-follow-up.json` — 24h & 72h follow-up draft generator (requires your approval before sending)
- `workflow-4-errors-monitoring.json` — Immediate error trigger alerts + 8:00 AM daily lead summary
- `chatbot-system-prompt.md` & `knowledge-base.md` — Editable assistant prompt and service knowledge
- `sample-payloads.json` — Test JSON payloads for `/chat` and `/lead`

## 2. Required Credentials & Environment Variables

### Website Hosting Environment Variables (Vercel / Netlify / Cloudflare Pages)
```env
PUBLIC_N8N_CHAT_WEBHOOK=https://your-n8n-host/webhook/chat
PUBLIC_N8N_LEAD_WEBHOOK=https://your-n8n-host/webhook/lead
PUBLIC_FORM_FALLBACK_ENDPOINT=https://formspree.io/f/your-id
PUBLIC_WEB3FORMS_KEY=your-optional-web3forms-key
PUBLIC_PLAUSIBLE_DOMAIN=technsyntax.site
PUBLIC_GA4_ID=G-XXXXXXXXXX
```

### n8n Environment Variables & Credentials
```env
N8N_BASE_URL=https://your-n8n-host
TECHNSYNTAX_WEBHOOK_SECRET=replace-with-32-char-random-secret
TECHNSYNTAX_BOOKING_URL=https://cal.com/technsyntax/free-call
GOOGLE_SHEET_LEADS_ID=your-google-sheet-id
WHATSAPP_ALERT_WEBHOOK_OR_CLOUD_API=https://graph.facebook.com/v21.0/PHONE_ID/messages
```
Credentials to connect inside n8n UI:
1. **OpenAI or Anthropic** API key (for Workflow 1 AI Agent)
2. **Google Sheets OAuth2** (sheet `Leads` with columns: `leadId, name, email, whatsapp, company, service, budget, message, source, requestedChecklist, leadScore, booked, followUpStage, createdAt`)
3. **SMTP / Gmail** for `info@technsyntax.site`
4. **WhatsApp Business Cloud API / Twilio / Telegram** for hot-lead alerts

> **Security note on `x-technsyntax-secret`:** Never put `TECHNSYNTAX_WEBHOOK_SECRET` in browser JavaScript. This project already includes Cloudflare Pages Functions at `functions/api/chat.js` and `functions/api/lead.js` that inject `x-technsyntax-secret` server-side. Simply set `N8N_CHAT_WEBHOOK_URL`, `N8N_LEAD_WEBHOOK_URL`, and `TECHNSYNTAX_WEBHOOK_SECRET` in your Cloudflare Pages environment variables (and leave `PUBLIC_N8N_*` empty so the browser calls `/api/chat` and `/api/lead`).

## 3. Hosting n8n
- **Option A (Simplest): n8n Cloud** — Create an account at n8n.io, import the 4 JSON files, connect credentials, test with `sample-payloads.json`, and toggle each workflow Active.
- **Option B: Docker on a VPS with HTTPS (Caddy/Nginx reverse proxy)** — Run `n8nio/n8n:latest` behind Caddy with automatic TLS (`n8n.technsyntax.site`), set `N8N_HOST`, `WEBHOOK_URL`, and `EXECUTIONS_DATA_PRUNE=true`, and set workflow error handling to Workflow 4.
