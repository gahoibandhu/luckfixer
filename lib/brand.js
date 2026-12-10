// lib/brand.js — single source of truth for the product name / site URL.
// Public pages (rashifal, rashi, moolank, ram-shalaka) read from here, so the planned
// product-name changes are a one-line change for them. (Brand: AstroBharat, domain astrobharat.in.)
export const BRAND = {
  name: 'AstroBharat',
  tagline: { hi: 'AI वैदिक ज्योतिष चैट', en: 'AI Vedic astrology chat' },
  // One place for the public address. Set NEXT_PUBLIC_SITE_URL in Vercel to move the whole site (canonical links, sitemap, robots,
  // share texts, e-mail links) to another domain without a code change.
  // v19.9: the default is now the real production host. On Vercel astrobharat.in redirects (308) to www.astrobharat.in, so the canonical
  // address is https://www.astrobharat.in — a canonical that points at a URL which itself redirects splits search-engine authority.
  // (Before v19.9 the default was the retired https://luckfixer.jaigahoi.in, which is what the live site still announced when the env var was unset.)
  site: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.astrobharat.in').replace(/\/+$/, ''),
  host: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.astrobharat.in').replace(/^https?:\/\//, '').replace(/\/+$/, ''),
  // Logo files live in /public/brand (served from our own domain: no third-party CDN, works offline-first, same file for header, e-mails and share cards).
  logo: '/brand/logo-mark-256.png',          // transparent rounded mark - headers, login, chat
  ogImage: '/brand/og-share.png',            // 1200x630 share card (Open Graph / WhatsApp / Twitter)
  logoFull: '/brand/logo-full-light.png',    // full logo with wordmark on a light background (print, documents)
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@astrobharat.in',   // v20.1: default is the support address; NEXT_PUBLIC_CONTACT_EMAIL in Vercel still overrides it. Shown in the footer and on /contact, /about, /privacy, /terms, /disclaimer
};
