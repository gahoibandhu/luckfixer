// lib/vrat-kathas.js — the owner's Vrat Katha Sangrah: 51 kathas (data/vrat_katha_library.json, built by scripts/import-vrat-kathas.mjs from the owner's file).
// The wording is exactly as supplied. Published as supplied (text_status user_supplied_cleaned, see lib/devotional.js for the rule).
import LIB from '@/data/vrat_katha_library.json';

export const KATHAS = LIB.items;
export const kathaBySlug = (slug) => KATHAS.find(k => k.slug === slug) || null;
export const kathaHref = (k) => `/vrat-katha/${k.slug}`;

// the groups, in the order of the file's index
export const KATHA_GROUPS = KATHAS.reduce((acc, k) => {
  const last = acc[acc.length - 1];
  if (last && last.hi === k.group_hi) last.items.push(k); else acc.push({ hi: k.group_hi, items: [k] });
  return acc;
}, []);

// the paragraphs of a section (blank line = new paragraph; single line breaks inside a paragraph are kept)
export const parasOf = (text) => String(text || '').split(/\n\s*\n/).map(p => p.split('\n').map(l => l.trim()).filter(Boolean).join('\n')).filter(Boolean);

// where the same observance has a calendar on the site
export const RELATED = {
  'utpanna-ekadashi': '/ekadashi', 'nirjala-ekadashi': '/ekadashi', 'devshayani-ekadashi': '/ekadashi', 'papmochani-ekadashi': '/ekadashi', 'mohini-ekadashi': '/ekadashi', 'putrada-ekadashi': '/ekadashi',
  'pradosh-vrat': '/pradosh', 'purnima-vrat': '/purnima', 'kartik-purnima': '/purnima', 'sharad-purnima': '/purnima', 'somvati-amavasya': '/amavasya', 'mauni-amavasya': '/amavasya',
  'sankashti-chaturthi': '/sankashti', 'diwali-lakshmi-ganesh-pujan': '/tyohar', 'janmashtami': '/tyohar', 'raksha-bandhan': '/tyohar', 'holika-dahan': '/tyohar', 'ram-navami': '/tyohar',
};
