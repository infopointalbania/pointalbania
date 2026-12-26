import type { APIRoute } from 'astro';
import { allowedOrigin, createSession, json, login, setSessionCookie } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  let body: Record<string, unknown>;
  try { body = await context.request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  const admin = login(String(body.username || ''), String(body.password || ''));
  if (!admin) return json({ error: 'Incorrect username or password' }, 401);
  setSessionCookie(context, createSession(admin.id));
  return json({ ok: true, username: admin.username, isDefault: !!admin.is_default });
};
