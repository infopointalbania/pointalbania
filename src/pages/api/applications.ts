import type { APIRoute } from 'astro';
import { createApplication } from '../../lib/db';
import { allowedOrigin, json } from '../../lib/auth';
import { parseApplicationInput } from '../../lib/validate';

export const prerender = false;

const attempts = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (recent.length >= 5) return true;
  recent.push(now);
  attempts.set(ip, recent);
  return false;
}

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  const ip = context.clientAddress || 'unknown';
  if (rateLimited(ip)) return json({ error: 'Too many submissions. Please try again later.' }, 429);

  let body: Record<string, unknown>;
  try { body = await context.request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  if (body.company_fax) return json({ ok: true }); // honeypot

  const { input, error } = parseApplicationInput(body);
  if (!input) return json({ error }, 400);
  const application = createApplication(input);
  return json({ ok: true, id: application.id }, 201);
};
