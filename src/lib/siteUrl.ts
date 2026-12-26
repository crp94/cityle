/** Canonical public origin, without a trailing slash. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cityle.carlosrodriguezpardo.es'
).replace(/\/+$/, '');
