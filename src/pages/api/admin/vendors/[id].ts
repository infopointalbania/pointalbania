import type { APIRoute } from 'astro';
import { deleteVendor, getVendorById, updateVendor } from '../../../../lib/db';
import { allowedOrigin, json, requireAdmin } from '../../../../lib/auth';
import { parseVendorInput } from '../../../../lib/validate';

export const prerender = false;

const idFrom = (context: APIContextLike): number => Number(context.params.id);
type APIContextLike = { params: Record<string, string | undefined> };

export const GET: APIRoute = async (context) => {
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  const vendor = getVendorById(idFrom(context));
  if (!vendor) return json({ error: 'Listing not found' }, 404);
  return json({ vendor });
};

export const PUT: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  let body: Record<string, unknown>;
  try { body = await context.request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  const { input, error } = parseVendorInput(body);
  if (!input) return json({ error }, 400);
  const vendor = updateVendor(idFrom(context), input);
  if (!vendor) return json({ error: 'Listing not found' }, 404);
  return json({ vendor });
};

export const DELETE: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  const ok = deleteVendor(idFrom(context));
  if (!ok) return json({ error: 'Listing not found' }, 404);
  return json({ ok: true });
};
