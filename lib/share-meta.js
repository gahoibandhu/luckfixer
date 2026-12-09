// lib/share-meta.js — the "link preview" tags (Open Graph + Twitter card) of one page, so that a link shared on WhatsApp / Facebook / X / Telegram
// shows THIS page's title and description, not the site-wide ones. (Before v19.13 these pages inherited the home page's preview text.)
// A page that sets openGraph replaces the whole inherited openGraph object, so the image is repeated here.
import { BRAND } from '@/lib/brand';

export function socialMeta({ title, description, path }) {
  const images = [{ url: BRAND.ogImage, width: 1200, height: 630, alt: title }];
  return {
    openGraph: { title, description, url: path, siteName: BRAND.name, images, type: 'article', locale: 'hi_IN' },
    twitter: { card: 'summary_large_image', title, description, images: [BRAND.ogImage] },
  };
}
