/**
 * Cloudflare Pages Function: /api/chat
 * Proxies chat messages to n8n Workflow 1 and injects X-TechnSyntax-Secret server-side.
 * Set N8N_CHAT_WEBHOOK_URL and TECHNSYNTAX_WEBHOOK_SECRET in Cloudflare Pages Environment Variables.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  const target = env.N8N_CHAT_WEBHOOK_URL || 'https://n8n.technsyntax.site/webhook/technsyntax-chat';

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const sessionId = String(body.sessionId || '').trim().slice(0, 64);
  const message = String(body.message || '').trim();
  if (!sessionId || !message || message.length > 800) {
    return new Response(JSON.stringify({ error: 'Invalid sessionId or message length' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const upstream = await fetch(target, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(env.TECHNSYNTAX_WEBHOOK_SECRET
        ? { 'x-technsyntax-secret': env.TECHNSYNTAX_WEBHOOK_SECRET }
        : {}),
    },
    body: JSON.stringify({
      sessionId,
      message,
      page: String(body.page || body.pageUrl || ''),
      pageUrl: String(body.pageUrl || ''),
      source: String(body.source || 'technsyntax.site'),
      timestamp: String(body.timestamp || new Date().toISOString()),
    }),
  });

  const data = await upstream.text();
  return new Response(data, {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
