export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://magraytextiles.com'
).replace(/\/+$/, '');

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || '';
export const GOOGLE_SITE_VERIFICATION =
    process.env.GOOGLE_SITE_VERIFICATION?.trim() || '';

export function absoluteUrl(path = '/'): string {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `${SITE_URL}${normalized}`;
}
