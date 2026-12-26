import type { APIRoute } from 'astro';
import { getAdmin, json } from '../../../lib/auth';

export const prerender = false;

export const GET: APIRoute = async (context) => {
  const admin = getAdmin(context);
  if (!admin) return json({ authenticated: false }, 401);
  return json({ authenticated: true, username: admin.username, isDefault: !!admin.is_default });
};
