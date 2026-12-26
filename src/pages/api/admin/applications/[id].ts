import type { APIRoute } from 'astro';
import { deleteApplication, setApplicationStatus } from '../../../../lib/db';
import { allowedOrigin, json, requireAdmin } from '../../../../lib/auth';

export const prerender = false;

export const PATCH: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  let body: Record<string, unknown>;
  try { body = await context.request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  const status = String(body.status || '');
  if (!['pending', 'approved', 'rejected'].includes(status)) return json({ error: 'Invalid status' }, 400);
  const application = setApplicationStatus(Number(context.params.id), status as 'pending' | 'approved' | 'rejected');
  if (!application) return json({ error: 'Application not found' }, 404);
  return json({ application });
};

export const DELETE: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  const ok = deleteApplication(Number(context.params.id));
  if (!ok) return json({ error: 'Application not found' }, 404);
  return json({ ok: true });
};
