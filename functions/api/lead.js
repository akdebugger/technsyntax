/**
 * Cloudflare Pages Function: /api/lead
 * Validates form input server-side, checks honeypot, and forwards to n8n Workflow 2
 * with X-TechnSyntax-Secret injected securely on the server.
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  const target = env.N8N_LEAD_WEBHOOK_URL;
  if (!target) {
    return new Response(
      JSON.stringify({ error: 'N8N_LEAD_WEBHOOK_URL is not configured yet.' }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (body._gotcha && String(body._gotcha).trim() !== '') {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const email = String(body.email || '').trim();
  const name = String(body.name || '').trim();
  if (!email || !email.includes('@') || !name) {
    return new Response(JSON.stringify({ error: 'Name and valid email are required.' }), {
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
    body: JSON.stringify(body),
  });

  const data = await upstream.text();
  return new Response(data, {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
