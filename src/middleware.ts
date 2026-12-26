import { defineMiddleware } from 'astro:middleware';

// Manual i18n routing: locale is taken from the [lang] route param and
// non-localized routes (/admin, /api, /sitemap-*.xml) stay accessible.
export const onRequest = defineMiddleware((_context, next) => next());
