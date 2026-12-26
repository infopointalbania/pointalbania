import type { APIRoute } from 'astro';
import { allowedOrigin, destroySession, json } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  destroySession(context);
  return json({ ok: true });
};
