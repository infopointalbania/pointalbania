import type { APIRoute } from 'astro';
import { createVendor, listVendors } from '../../../lib/db';
import { allowedOrigin, json, requireAdmin } from '../../../lib/auth';
import { parseVendorInput } from '../../../lib/validate';

export const prerender = false;

export const GET: APIRoute = async (context) => {
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  return json({ vendors: listVendors() });
};

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  let body: Record<string, unknown>;
  try { body = await context.request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  const { input, error } = parseVendorInput(body);
  if (!input) return json({ error }, 400);
  const vendor = createVendor(input);
  return json({ vendor }, 201);
};
