const rawBase = import.meta.env.BASE_URL || '/';

/** Base path without a trailing slash, e.g. "/trpg-site" or "". */
export const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

/** Build a URL that works both locally and under a GitHub Pages base path. */
export function href(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}
