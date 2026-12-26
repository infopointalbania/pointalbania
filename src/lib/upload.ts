import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { UPLOADS_DIR } from './db';

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif'
};

const EXT_TO_MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif'
};

const MAX_BYTES = 8 * 1024 * 1024;

export async function saveUpload(file: FormDataEntryValue | null): Promise<string> {
  if (!file || typeof file === 'string') throw new Error('No file received');
  const ext = MIME_TO_EXT[file.type];
  if (!ext) throw new Error('Only JPG, PNG, WebP, GIF and AVIF images are allowed');
  if (file.size === 0 || file.size > MAX_BYTES) throw new Error('Image must be smaller than 8 MB');

  const bytes = Buffer.from(await file.arrayBuffer());
  const name = `${Date.now()}-${randomBytes(8).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, name), bytes);
  return `/uploads/${name}`;
}

export function readUpload(relativePath: string): { bytes: Uint8Array; type: string } | null {
  const clean = relativePath.replace(/^\/+/, '');
  if (!clean || clean.includes('..') || clean.includes('\\') || clean.includes('/')) return null;
  const ext = path.extname(clean).toLowerCase();
  const type = EXT_TO_MIME[ext];
  if (!type) return null;
  const full = path.resolve(UPLOADS_DIR, clean);
  if (!full.startsWith(UPLOADS_DIR + path.sep)) return null;
  if (!fs.existsSync(full)) return null;
  return { bytes: fs.readFileSync(full), type };
}
