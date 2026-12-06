// lib/devotional.js — the owner's devotional library (mantras, stotras, ashtakams, extra aartis) from data/devotional_library.json
// and its navigation tree data/devotional_tree.json (both are the owner's files, kept unchanged).
//
// PUBLISH RULE (Dec 2026): only items whose text was SUPPLIED BY THE OWNER are shown on the site
// (text_status user_supplied_reviewed / user_supplied_cleaned / proofread). Items marked "drafted_unverified" (text written by Claude from memory)
// and the vrat kathas (own-words retellings) stay in the data but are NOT published until the owner proofreads them and the status is changed.
// Add 'drafted_unverified' to PUBLISH_STATUSES only if you really want drafts online.
import LIB from '@/data/devotional_library.json';
import TREE from '@/data/devotional_tree.json';

export const PUBLISH_STATUSES = ['user_supplied_reviewed', 'user_supplied_cleaned', 'proofread'];
const OK = new Set(PUBLISH_STATUSES);

const clean = (t) => String(t || '').replace(/\r/g, '').split('\n').map(l => l.replace(/[ \t]+$/, '').replace(/[ \t]{2,}/g, ' ')).join('\n').trim();

export const ALL_ITEMS = LIB.items;
export const ITEM_BY_ID = Object.fromEntries(ALL_ITEMS.map(i => [i.id, i]));
export const isPublished = (it) => !!it && OK.has(it.text_status) && clean(it.text).length > 0;

// text -> stanzas (blocks separated by a blank line; each block is an array of lines) — the shape ReadingText and the library cards use
export function stanzasOf(text) {
  return clean(text).split(/\n\s*\n/).map(b => b.split('\n').map(l => l.trim()).filter(Boolean)).filter(b => b.length);
}

// ── tree helpers (mantra-stotra part) ─────────────────────────────────
const NODES = {};
(function walk(nodes, parent) { for (const n of nodes) { NODES[n.path] = { ...n, parentPath: parent }; walk(n.children || [], n.path); } })(TREE.root, null);
export const nodeByPath = (p) => NODES[p] || null;
function idsUnder(n) { return [...(n.item_ids || []), ...(n.children || []).flatMap(c => idsUnder(NODES[c.path]))]; }
export const publishedUnder = (path) => { const n = NODES[path]; return n ? idsUnder(n).map(id => ITEM_BY_ID[id]).filter(isPublished) : []; };
export const urlOf = (item) => TREE.item_index[item.id]?.url_path || null;
export const crumbsOf = (item) => {
  const ix = TREE.item_index[item.id]; if (!ix) return [];
  const parts = ix.node_path.split('/').filter(Boolean); const out = [];
  for (let k = 1; k <= parts.length; k++) { const p = '/' + parts.slice(0, k).join('/'); const n = NODES[p]; if (n) out.push({ path: p, hi: n.label_hi, en: n.label_en }); }
  return out;
};

const MS = '/mantra-stotra';
export const msItems = () => ALL_ITEMS.filter(i => isPublished(i) && (urlOf(i) || '').startsWith(MS + '/'));
// every hub / group page that has at least one published item below it
export const msNodePaths = () => Object.keys(NODES).filter(p => (p === MS || p.startsWith(MS + '/')) && publishedUnder(p).length > 0);
export const msAllPaths = () => [...msNodePaths(), ...msItems().map(urlOf)];

// ── extra aartis → the shape of lib/aarti.js (flat URL /aarti/<slug>, existing URLs are never changed) ──
const SKIP_AARTI_IDS = new Set(['arti-14']);   // Santoshi Mata aarti: /aarti/santoshi-mata-aarti is already live
export function libraryAartis(existingSlugs) {
  return ALL_ITEMS.filter(i => i.category === 'arti' && isPublished(i) && !SKIP_AARTI_IDS.has(i.id) && !existingSlugs.has(i.slug)).map(i => {
    const ix = TREE.item_index[i.id]; const grp = ix ? { hi: ix.breadcrumb_hi[ix.breadcrumb_hi.length - 1], en: ix.breadcrumb_en[ix.breadcrumb_en.length - 1] } : { hi: '', en: '' };
    const about = {};
    const s = i.summary || i.meaning; if (typeof s === 'string' && s.trim()) about.meaning = { hi: s.trim(), en: s.trim() };
    if (typeof i.benefits === 'string' && i.benefits.trim()) about.benefits = { hi: i.benefits.trim(), en: i.benefits.trim() };
    return {
      slug: i.slug, kind: 'aarti', hi: i.title_hi, en: i.title_en,
      by: { hi: i.author || 'पारंपरिक', en: i.author || 'Traditional' },
      deity: grp, days: { hi: '', en: '' },
      note: { hi: 'यह पाठ एक प्रचलित रूप पर आधारित है; अलग-अलग क्षेत्रों में शब्द भिन्न मिल सकते हैं।', en: 'This text follows one popular form; wording differs from region to region.' },
      ...(Object.keys(about).length ? { about } : {}),
      text: stanzasOf(i.text),
    };
  });
}

// chat policy of the library (owner decision): an item with recommend_in_chat === false must never be suggested by the AI chat
export const chatRecommendable = (id) => ITEM_BY_ID[id]?.chat_policy?.recommend_in_chat !== false;

// for the review log
export const heldItems = () => ALL_ITEMS.filter(i => !isPublished(i));
