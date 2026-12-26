import type { APIRoute } from 'astro';
import { readUpload } from '../../lib/upload';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const file = readUpload(params.path || '');
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(file.bytes, {
    status: 200,
    headers: {
      'Content-Type': file.type,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
