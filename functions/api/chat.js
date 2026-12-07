/**
 * Cloudflare Pages Function: /api/chat
 * Proxies website chat messages to the existing n8n website assistant workflow.
 * Set TECHNSYNTAX_N8N_CHAT_URL in Cloudflare Pages only if the production webhook changes.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  const target = env.TECHNSYNTAX_N8N_CHAT_URL || env.N8N_CHAT_WEBHOOK_URL || 'https://n8n.technsyntax.site/webhook/technsyntax-chat';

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
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(sessionId) || !message || message.length > 800) {
    return new Response(JSON.stringify({ error: 'Invalid sessionId or message length' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const upstream = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, message }),
      signal: AbortSignal.timeout(50000),
    });

    const data = await upstream.text();
    const contentType = upstream.headers.get('Content-Type') || 'application/json; charset=utf-8';
    return new Response(data, {
      status: upstream.status,
      headers: {
        'Content-Type': contentType.includes('charset') ? contentType : `${contentType}; charset=utf-8`,
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'The chat service is unavailable.' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
