import type { APIRoute } from 'astro';
import { allowedOrigin, changePassword, json, requireAdmin } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  const admin = requireAdmin(context);
  if (!admin) return json({ error: 'Not signed in' }, 401);
  let body: Record<string, unknown>;
  try { body = await context.request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  const current = String(body.current || '');
  const next = String(body.next || '');
  if (next.length < 10) return json({ error: 'New password must be at least 10 characters' }, 400);
  const ok = changePassword(admin.id, current, next);
  if (!ok) return json({ error: 'Current password is incorrect' }, 400);
  return json({ ok: true });
};
