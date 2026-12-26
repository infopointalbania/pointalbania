import { locales, type Locale } from '../i18n/config';
import type { Localized, LocalizedList, VendorInput, ApplicationInput } from './db';

const CATEGORIES = new Set(['hotel', 'guesthouse', 'car-rental', 'private-guide', 'restaurant', 'beach-club']);
const REGIONS = new Set(['sarande', 'tirana', 'alps', 'berat-gjirokaster', 'north-east', 'central']);

const str = (value: unknown, max = 2000): string =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export function normalizeLocalized(value: unknown): Localized {
  const out: Localized = {};
  if (!value || typeof value !== 'object') return out;
  const obj = value as Record<string, unknown>;
  for (const loc of locales) {
    const v = str(obj[loc], 10000);
    if (v) out[loc as Locale] = v;
  }
  return out;
}

export function normalizeHighlights(value: unknown): LocalizedList {
  const out: LocalizedList = {};
  if (!value || typeof value !== 'object') return out;
  const obj = value as Record<string, unknown>;
  for (const loc of locales) {
    const raw = obj[loc];
    const list = Array.isArray(raw)
      ? raw.map((x) => str(x, 300)).filter(Boolean)
      : str(raw, 4000).split('\n').map((x) => x.trim()).filter(Boolean);
    if (list.length) out[loc as Locale] = list.slice(0, 12);
  }
  return out;
}

export function parseVendorInput(body: Record<string, unknown>): { input?: VendorInput; error?: string } {
  const name = str(body.name, 160);
  const category = str(body.category, 40);
  const region = str(body.region, 40);
  if (!name) return { error: 'Business name is required' };
  if (!CATEGORIES.has(category)) return { error: 'Invalid category' };
  if (!REGIONS.has(region)) return { error: 'Invalid region' };

  const website = str(body.website, 400);
  if (website && !/^https?:\/\//i.test(website)) return { error: 'Website must start with http:// or https://' };

  const gallery = Array.isArray(body.gallery)
    ? body.gallery.map((x) => str(x, 400)).filter((x) => x.startsWith('/') || x.startsWith('https://'))
    : [];

  const rawImage = str(body.image, 400);
  const image = rawImage.startsWith('/') || rawImage.startsWith('https://') ? rawImage : '/images/sarande.jpg';

  return {
    input: {
      slug: body.slug !== undefined ? str(body.slug, 100) : undefined,
      name,
      category,
      region,
      location: str(body.location, 160),
      status: ['preview', 'partner', 'featured'].includes(str(body.status, 20)) ? str(body.status, 20) : 'preview',
      season: normalizeLocalized(body.season),
      summary: normalizeLocalized(body.summary),
      description: normalizeLocalized(body.description),
      highlights: normalizeHighlights(body.highlights),
      image,
      gallery,
      website,
      whatsapp: str(body.whatsapp, 60),
      contact_email: str(body.contact_email, 160)
    }
  };
}

export function parseApplicationInput(body: Record<string, unknown>): { input?: ApplicationInput; error?: string } {
  const contact_name = str(body.contact_name, 120);
  const business_name = str(body.business_name, 160);
  const category = str(body.category, 40);
  const region = str(body.region, 40);
  const email = str(body.email, 160);
  if (!contact_name || !business_name) return { error: 'Name and business name are required' };
  if (!CATEGORIES.has(category) || !REGIONS.has(region)) return { error: 'Please choose a valid category and region' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please enter a valid email address' };
  const website = str(body.website, 400);
  if (website && !/^https?:\/\//i.test(website)) return { error: 'Website must start with http:// or https://' };

  return {
    input: {
      contact_name,
      business_name,
      category,
      region,
      location: str(body.location, 160),
      email,
      phone: str(body.phone, 60),
      whatsapp: str(body.whatsapp, 60),
      website,
      details: str(body.details, 4000),
      shoot: body.shoot === true || body.shoot === 'true' || body.shoot === 'on',
      locale: locales.includes(str(body.locale, 10) as Locale) ? str(body.locale, 10) : 'en'
    }
  };
}
