# TechnSyntax n8n integration

## Website chatbot connection

The current website chatbot is connected through the Cloudflare Pages Function at `/api/chat`. The function forwards a validated `{ sessionId, message }` JSON body to the existing n8n production webhook:

```text
https://n8n.technsyntax.site/webhook/technsyntax-chat
```

The function uses that URL by default. To change it, configure the Cloudflare Pages production environment variable `TECHNSYNTAX_N8N_CHAT_URL`. The website does not send CRM fields, a page URL, or a webhook secret from the visitor's browser.

The current n8n workflow is named **Tech'nSyntax Website Contact Chatbot**. It validates the message and session identifier, replies through its website response node, and has an error fallback. Its configured allowed origins should include `https://technsyntax.site` and `https://www.technsyntax.site`.

## CRM and public access

The assistant workflow has CRM read/create/update tools. Keep its consent rules in place: ask before sharing contact details with the team or creating/updating a CRM record, and never reveal another person's record. The webhook currently has no request authentication, so apply suitable edge rate limiting and abuse controls before enabling or exposing an inactive workflow publicly. Do not put credentials or private webhook secrets in frontend code or this repository.

The website chat sends only a validated message and an opaque session ID. If the n8n service is unavailable, the widget reports that clearly and offers email and WhatsApp contact links.

## Included workflow JSON files

The `workflow-*.json` files and `sample-payloads.json` are repository examples from an earlier implementation. They are not the live website chatbot endpoint described above and should not be imported over the current workflow without review. The current live workflow remains managed in the n8n instance.

## Deployment

The Cloudflare Pages project builds from the GitHub `main` branch. Chat configuration is handled by the Pages Function; no client-side n8n URL or CRM credentials are required. The Pages environment can override the webhook using `TECHNSYNTAX_N8N_CHAT_URL` if needed.
