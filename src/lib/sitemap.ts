import { locales, localizedPath } from '../i18n/config';
import { listVendors } from './db';

const SITE = 'https://pointalbania.com';
const STATIC_PATHS = ['', 'see-do', 'plan-your-stay', 'places', 'vendors', 'for-vendors', 'about', 'contact'];

export function allPublicUrls(): string[] {
  const urls: string[] = [];
  for (const locale of locales) {
    for (const p of STATIC_PATHS) {
      urls.push(new URL(localizedPath(locale, p), SITE).toString());
    }
  }
  for (const vendor of listVendors()) {
    for (const locale of locales) {
      urls.push(new URL(localizedPath(locale, `vendors/${vendor.slug}`), SITE).toString());
    }
  }
  return urls;
}

export function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
