import type { APIRoute } from 'astro';
import { allowedOrigin, json, requireAdmin } from '../../../lib/auth';
import { saveUpload } from '../../../lib/upload';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  try {
    const form = await context.request.formData();
    const url = await saveUpload(form.get('file'));
    return json({ url }, 201);
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : 'Upload failed' }, 400);
  }
};
