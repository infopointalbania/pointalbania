import type { APIContext } from 'astro';
import { randomBytes } from 'node:crypto';
import { db, hashPassword, verifyPassword } from './db';

const COOKIE = 'pa_admin';
const SESSION_DAYS = 7;

export type AdminUser = {
  id: number;
  username: string;
  is_default: number;
};

type AdminRow = { id: number; username: string; password_hash: string; is_default: number };

export function login(username: string, password: string): AdminUser | null {
  const row = db.prepare('SELECT * FROM admins WHERE username = ?').get(username.trim()) as AdminRow | undefined;
  if (!row || !verifyPassword(password, row.password_hash)) return null;
  return { id: row.id, username: row.username, is_default: row.is_default };
}

export function createSession(userId: number): string {
  const token = randomBytes(32).toString('hex');
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  db.prepare('INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .run(token, userId, expires, new Date().toISOString());
  return token;
}

export function setSessionCookie(context: APIContext, token: string) {
  context.cookies.set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: context.url.protocol === 'https:',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60
  });
}

export function clearSessionCookie(context: APIContext) {
  context.cookies.delete(COOKIE, { path: '/' });
}

export function getAdmin(context: APIContext): AdminUser | null {
  const token = context.cookies.get(COOKIE)?.value;
  if (!token) return null;
  const row = db.prepare(`
    SELECT a.id, a.username, a.is_default
    FROM sessions s JOIN admins a ON a.id = s.user_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, Date.now()) as AdminUser | undefined;
  return row || null;
}

export function destroySession(context: APIContext) {
  const token = context.cookies.get(COOKIE)?.value;
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  clearSessionCookie(context);
}

export function changePassword(userId: number, currentPassword: string, newPassword: string): boolean {
  const row = db.prepare('SELECT password_hash FROM admins WHERE id = ?').get(userId) as { password_hash: string } | undefined;
  if (!row || !verifyPassword(currentPassword, row.password_hash)) return false;
  db.prepare('UPDATE admins SET password_hash = ?, is_default = 0 WHERE id = ?')
    .run(hashPassword(newPassword), userId);
  db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId);
  return true;
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

export function requireAdmin(context: APIContext): AdminUser | null {
  return getAdmin(context);
}

// Defense in depth: Astro's built-in origin check blocks form-like cross-site
// POSTs; this additionally rejects any cross-site Origin header on JSON APIs.
// Requests without an Origin header (e.g. curl) rely on Astro's check plus
// the httpOnly SameSite=Lax session cookie and requireAdmin().
export function allowedOrigin(context: APIContext): boolean {
  const origin = context.request.headers.get('origin');
  if (!origin) return true;
  return origin === context.url.origin;
}
