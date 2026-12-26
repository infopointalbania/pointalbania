import type { APIRoute } from 'astro';
import { createVendor, getApplicationById, setApplicationStatus, setApplicationVendor } from '../../../../../lib/db';
import { allowedOrigin, json, requireAdmin } from '../../../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async (context) => {
  if (!allowedOrigin(context)) return json({ error: 'Invalid request origin' }, 403);
  if (!requireAdmin(context)) return json({ error: 'Not signed in' }, 401);
  const id = Number(context.params.id);
  const application = getApplicationById(id);
  if (!application) return json({ error: 'Application not found' }, 404);
  if (application.vendor_id) {
    return json({ error: 'A listing already exists for this application' }, 409);
  }

  const summary = (application.details || `${application.business_name} — Point Albania partner`).slice(0, 300);
  const vendor = createVendor({
    name: application.business_name,
    category: application.category,
    region: application.region,
    location: application.location || '',
    status: 'partner',
    summary: { en: summary },
    description: { en: application.details || summary },
    highlights: {},
    website: application.website,
    whatsapp: application.whatsapp || application.phone,
    contact_email: application.email,
    image: '/images/sarande.jpg',
    gallery: []
  });

  setApplicationVendor(id, vendor.id);
  setApplicationStatus(id, 'approved');
  return json({ vendor, application: getApplicationById(id) }, 201);
};
