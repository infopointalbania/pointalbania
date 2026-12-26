import type { APIRoute } from 'astro';
import { listApplications } from '../../../lib/db';
import { json, requireAdmin } from '../../../lib/auth';

export const prerender = false;

export const GET: APIRoute = async (context) => {
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  return json({ applications: listApplications() });
};
