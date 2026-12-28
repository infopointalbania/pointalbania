import { DatabaseSync as Database } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { locales, type Locale } from '../i18n/config';
import type { VendorCategory, VendorRegion } from '../i18n/vendorTranslations';
import { vendors as seedVendors } from '../data/vendors';

export type Localized = Partial<Record<Locale, string>>;
export type LocalizedList = Partial<Record<Locale, string[]>>;
export type VendorStatus = 'preview' | 'partner' | 'featured';
export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export type VendorRecord = {
  id: number;
  slug: string;
  name: string;
  category: VendorCategory;
  region: VendorRegion;
  location: string;
  status: VendorStatus;
  season: Localized;
  summary: Localized;
  description: Localized;
  highlights: LocalizedList;
  image: string;
  gallery: string[];
  website: string;
  whatsapp: string;
  contact_email: string;
  created_at: string;
  updated_at: string;
};

export type ApplicationRecord = {
  id: number;
  status: ApplicationStatus;
  contact_name: string;
  business_name: string;
  category: VendorCategory;
  region: VendorRegion;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  website: string;
  details: string;
  shoot: number;
  locale: string;
  vendor_id: number | null;
  created_at: string;
  reviewed_at: string | null;
};

export type VendorInput = {
  slug?: string;
  name: string;
  category: string;
  region: string;
  location: string;
  status: string;
  season?: Localized;
  summary?: Localized;
  description?: Localized;
  highlights?: LocalizedList;
  image?: string;
  gallery?: string[];
  website?: string;
  whatsapp?: string;
  contact_email?: string;
};

export const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), 'data'));
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new Database(path.join(DATA_DIR, 'pointalbania.db'), { timeout: 5000 });
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    is_default INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS vendors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    region TEXT NOT NULL,
    location TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'preview',
    season TEXT NOT NULL DEFAULT '{}',
    summary TEXT NOT NULL DEFAULT '{}',
    description TEXT NOT NULL DEFAULT '{}',
    highlights TEXT NOT NULL DEFAULT '{}',
    image TEXT NOT NULL DEFAULT '/images/sarande.jpg',
    gallery TEXT NOT NULL DEFAULT '[]',
    website TEXT NOT NULL DEFAULT '',
    whatsapp TEXT NOT NULL DEFAULT '',
    contact_email TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    status TEXT NOT NULL DEFAULT 'pending',
    contact_name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    category TEXT NOT NULL,
    region TEXT NOT NULL,
    location TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    whatsapp TEXT NOT NULL DEFAULT '',
    website TEXT NOT NULL DEFAULT '',
    details TEXT NOT NULL DEFAULT '',
    shoot INTEGER NOT NULL DEFAULT 0,
    locale TEXT NOT NULL DEFAULT 'en',
    vendor_id INTEGER,
    created_at TEXT NOT NULL,
    reviewed_at TEXT
  );
`);

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, 'hex');
  const actual = scryptSync(password, salt, expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

const DEFAULT_USER = process.env.ADMIN_USER || 'admin';
const DEFAULT_PASS = process.env.ADMIN_PASSWORD || 'PointAlbania2026!';

function seed() {
  const now = new Date().toISOString();
  const adminCount = (db.prepare('SELECT COUNT(*) AS c FROM admins').get() as { c: number }).c;
  if (adminCount === 0) {
    db.prepare('INSERT INTO admins (username, password_hash, is_default, created_at) VALUES (?, ?, 1, ?)')
      .run(DEFAULT_USER, hashPassword(DEFAULT_PASS), now);
    console.log(`[Point Albania] Created default admin "${DEFAULT_USER}". Change the password in /admin immediately.`);
  }

  const vendorCount = (db.prepare('SELECT COUNT(*) AS c FROM vendors').get() as { c: number }).c;
  if (vendorCount === 0 && seedVendors.length > 0) {
    const stmt = db.prepare(`
      INSERT INTO vendors (slug, name, category, region, location, status, season, summary, description, highlights, image, gallery, website, whatsapp, contact_email, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const v of seedVendors) {
      stmt.run(
        v.slug, v.name, v.category, v.region, v.location, v.status,
        JSON.stringify(v.season), JSON.stringify(v.summary), JSON.stringify(v.description),
        JSON.stringify(v.highlights), v.image, JSON.stringify(v.gallery),
        v.website || '', v.whatsapp || '', '', now, now
      );
    }
    console.log(`[Point Albania] Seeded ${seedVendors.length} preview listings.`);
  }
}

seed();

function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try { return JSON.parse(raw) as T; } catch { return fallback; }
}

function rowToVendor(row: Record<string, unknown>): VendorRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    name: String(row.name),
    category: String(row.category) as VendorCategory,
    region: String(row.region) as VendorRegion,
    location: String(row.location || ''),
    status: (['preview', 'partner', 'featured'].includes(String(row.status)) ? row.status : 'preview') as VendorStatus,
    season: parseJson<Localized>(String(row.season), {}),
    summary: parseJson<Localized>(String(row.summary), {}),
    description: parseJson<Localized>(String(row.description), {}),
    highlights: parseJson<LocalizedList>(String(row.highlights), {}),
    image: String(row.image || '/images/sarande.jpg'),
    gallery: parseJson<string[]>(String(row.gallery), []),
    website: String(row.website || ''),
    whatsapp: String(row.whatsapp || ''),
    contact_email: String(row.contact_email || ''),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at)
  };
}

function rowToApplication(row: Record<string, unknown>): ApplicationRecord {
  return {
    id: Number(row.id),
    status: (['pending', 'approved', 'rejected'].includes(String(row.status)) ? row.status : 'pending') as ApplicationStatus,
    contact_name: String(row.contact_name || ''),
    business_name: String(row.business_name || ''),
    category: String(row.category) as VendorCategory,
    region: String(row.region) as VendorRegion,
    location: String(row.location || ''),
    email: String(row.email || ''),
    phone: String(row.phone || ''),
    whatsapp: String(row.whatsapp || ''),
    website: String(row.website || ''),
    details: String(row.details || ''),
    shoot: Number(row.shoot || 0),
    locale: String(row.locale || 'en'),
    vendor_id: row.vendor_id == null ? null : Number(row.vendor_id),
    created_at: String(row.created_at),
    reviewed_at: row.reviewed_at == null ? null : String(row.reviewed_at)
  };
}

export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function uniqueSlug(base: string, excludeId?: number): string {
  const clean = slugify(base) || 'partner';
  let candidate = clean;
  let n = 2;
  while (true) {
    const row = db.prepare('SELECT id FROM vendors WHERE slug = ?').get(candidate) as { id: number } | undefined;
    if (!row || row.id === excludeId) return candidate;
    candidate = `${clean}-${n++}`;
  }
}

export function listVendors(): VendorRecord[] {
  const rows = db.prepare('SELECT * FROM vendors ORDER BY CASE status WHEN \'featured\' THEN 0 WHEN \'partner\' THEN 1 ELSE 2 END, id DESC').all() as Record<string, unknown>[];
  return rows.map(rowToVendor);
}

export function getVendorById(id: number): VendorRecord | null {
  const row = db.prepare('SELECT * FROM vendors WHERE id = ?').get(id) as Record<string, unknown> | undefined;
  return row ? rowToVendor(row) : null;
}

export function getVendorBySlug(slug: string): VendorRecord | null {
  const row = db.prepare('SELECT * FROM vendors WHERE slug = ?').get(slug) as Record<string, unknown> | undefined;
  return row ? rowToVendor(row) : null;
}

export function createVendor(input: VendorInput): VendorRecord {
  const now = new Date().toISOString();
  const slug = uniqueSlug(input.slug ? slugify(input.slug) : input.name);
  const status = ['preview', 'partner', 'featured'].includes(input.status) ? input.status : 'preview';
  const info = db.prepare(`
    INSERT INTO vendors (slug, name, category, region, location, status, season, summary, description, highlights, image, gallery, website, whatsapp, contact_email, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug, input.name.trim(), input.category, input.region, (input.location || '').trim(), status,
    JSON.stringify(input.season || {}), JSON.stringify(input.summary || {}),
    JSON.stringify(input.description || {}), JSON.stringify(input.highlights || {}),
    input.image || '/images/sarande.jpg', JSON.stringify(input.gallery || []),
    input.website || '', input.whatsapp || '', input.contact_email || '', now, now
  );
  return getVendorById(Number(info.lastInsertRowid))!;
}

export function updateVendor(id: number, input: Partial<VendorInput>): VendorRecord | null {
  const existing = getVendorById(id);
  if (!existing) return null;
  const now = new Date().toISOString();
  const slug = input.slug !== undefined ? uniqueSlug(slugify(input.slug) || existing.slug, id) : existing.slug;
  const status = input.status !== undefined && ['preview', 'partner', 'featured'].includes(input.status) ? input.status : existing.status;
  db.prepare(`
    UPDATE vendors SET slug=?, name=?, category=?, region=?, location=?, status=?, season=?, summary=?, description=?, highlights=?, image=?, gallery=?, website=?, whatsapp=?, contact_email=?, updated_at=?
    WHERE id=?
  `).run(
    slug,
    (input.name ?? existing.name).trim(),
    input.category ?? existing.category,
    input.region ?? existing.region,
    (input.location ?? existing.location).trim(),
    status,
    JSON.stringify(input.season ?? existing.season),
    JSON.stringify(input.summary ?? existing.summary),
    JSON.stringify(input.description ?? existing.description),
    JSON.stringify(input.highlights ?? existing.highlights),
    input.image ?? existing.image,
    JSON.stringify(input.gallery ?? existing.gallery),
    input.website ?? existing.website,
    input.whatsapp ?? existing.whatsapp,
    input.contact_email ?? existing.contact_email,
    now,
    id
  );
  return getVendorById(id);
}

export function deleteVendor(id: number): boolean {
  return db.prepare('DELETE FROM vendors WHERE id = ?').run(id).changes > 0;
}

export type ApplicationInput = {
  contact_name: string;
  business_name: string;
  category: string;
  region: string;
  location?: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  details?: string;
  shoot?: boolean;
  locale?: string;
};

export function listApplications(): ApplicationRecord[] {
  const rows = db.prepare('SELECT * FROM applications ORDER BY CASE status WHEN \'pending\' THEN 0 ELSE 1 END, id DESC').all() as Record<string, unknown>[];
  return rows.map(rowToApplication);
}

export function getApplicationById(id: number): ApplicationRecord | null {
  const row = db.prepare('SELECT * FROM applications WHERE id = ?').get(id) as Record<string, unknown> | undefined;
  return row ? rowToApplication(row) : null;
}

export function createApplication(input: ApplicationInput): ApplicationRecord {
  const now = new Date().toISOString();
  const info = db.prepare(`
    INSERT INTO applications (status, contact_name, business_name, category, region, location, email, phone, whatsapp, website, details, shoot, locale, created_at)
    VALUES ('pending', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    input.contact_name.trim(), input.business_name.trim(), input.category, input.region,
    (input.location || '').trim(), input.email.trim(), (input.phone || '').trim(),
    (input.whatsapp || '').trim(), (input.website || '').trim(), (input.details || '').trim(),
    input.shoot ? 1 : 0, input.locale || 'en', now
  );
  return getApplicationById(Number(info.lastInsertRowid))!;
}

export function setApplicationStatus(id: number, status: ApplicationStatus): ApplicationRecord | null {
  db.prepare('UPDATE applications SET status = ?, reviewed_at = ? WHERE id = ?')
    .run(status, new Date().toISOString(), id);
  return getApplicationById(id);
}

export function setApplicationVendor(id: number, vendorId: number) {
  db.prepare('UPDATE applications SET vendor_id = ? WHERE id = ?').run(vendorId, id);
}

export function deleteApplication(id: number): boolean {
  return db.prepare('DELETE FROM applications WHERE id = ?').run(id).changes > 0;
}

export function localized(value: Localized | undefined, locale: Locale): string {
  if (!value) return '';
  return value[locale] || value.en || locales.map((l) => value[l]).find((v) => v && v.trim()) || '';
}

export function localizedList(value: LocalizedList | undefined, locale: Locale): string[] {
  if (!value) return [];
  return value[locale]?.length ? value[locale]! : (value.en?.length ? value.en! : []);
}
