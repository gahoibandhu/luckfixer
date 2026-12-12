// components/MantraStotraView.jsx — the body of every /mantra-stotra/… page (hub, kind, group, item). The route files under app/mantra-stotra/ are thin wrappers around this.
// app/mantra-stotra/[[...path]]/page.jsx — hub, group pages and item pages for mantras, stotras and ashtakams (owner's devotional library).
// URLs follow data/devotional_tree.json: /mantra-stotra, /mantra-stotra/mantra, /mantra-stotra/mantra/<group>, /mantra-stotra/mantra/<group>/<slug>, … (all new URLs).
// Only owner-supplied texts are published (see lib/devotional.js). Every page lists exactly what the owner's file says; nothing is added.
import Link from '@/components/PLink';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import ReadingText from '@/components/ReadingText';
import { ITEM_BY_ID, isPublished, stanzasOf, nodeByPath, publishedUnder, urlOf, crumbsOf, msItems } from '@/lib/devotional';
import { aartiBySlug, aartiHref } from '@/lib/aarti';
import ShareBar from '@/components/ShareBar';
import { socialMeta } from '@/lib/share-meta';

const ROOT = '/mantra-stotra';

const itemAt = (full) => msItems().find(i => urlOf(i) === full) || null;
const glyphOf = (it) => (it.category === 'mantra' ? '📿' : '🔱');
const snippet = (s, n = 140) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

export function msMetadata(full) {
  const it = itemAt(full);
  if (it) {
    const title = `${it.title_hi} — पूरा पाठ | ${it.title_en}`;
    const description = `${it.title_hi} का पूरा पाठ बड़े अक्षरों में।${it.purpose ? ' ' + snippet(it.purpose) : ''} Full text of ${it.title_en}.`;
    return { title, description, alternates: { canonical: full }, ...socialMeta({ title: `${it.title_hi} — ${it.title_en}`, description, path: full }) };
  }
  const n = nodeByPath(full); if (!n || !publishedUnder(full).length) return {};
  const title = full === ROOT ? 'मंत्र एवं स्तोत्र — पूरा पाठ | Mantras & Stotras' : `${n.label_hi} — मंत्र एवं स्तोत्र | ${n.label_en}`;
  const description = `${n.label_hi} — मंत्र, स्तोत्र और अष्टकम् का पूरा पाठ बड़े अक्षरों में। ${n.label_en}: full texts in Hindi.`;
  return { title, description, alternates: { canonical: full }, ...socialMeta({ title, description, path: full }) };
}

const sec = { ...card, marginTop: '14px', fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' };
const hd = { color: 'var(--color-text-primary)' };
function Block({ hi, en, value, pre }) {
  if (!value || (Array.isArray(value) && !value.length)) return null;
  return (
    <section style={sec}>
      <b style={hd}><Bi hi={hi} en={en} /></b>
      {Array.isArray(value)
        ? <ul style={{ margin: '6px 0 0', paddingLeft: '20px' }}>{value.map((v, k) => <li key={k} style={{ marginBottom: '4px' }}>{typeof v === 'string' ? v : Object.values(v).join(' — ')}</li>)}</ul>
        : <p style={{ margin: '4px 0 0', whiteSpace: pre ? 'pre-line' : undefined }}>{value}</p>}
    </section>
  );
}

function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--color-text-tertiary)', lineHeight: 1.8 }}>
      <Link href="/" style={{ color: 'inherit' }}><Bi hi="होम" en="Home" /></Link>
      {items.map((c, k) => (<span key={c.path}> › {k === items.length - 1 ? <Bi hi={c.hi} en={c.en} /> : <Link href={c.path} style={{ color: 'inherit' }}><Bi hi={c.hi} en={c.en} /></Link>}</span>))}
    </nav>
  );
}

function hrefOf(it) {
  if (it.category === 'arti') return aartiBySlug(it.slug) ? aartiHref(aartiBySlug(it.slug)) : null;
  return isPublished(it) ? urlOf(it) : null;
}

export default function MantraStotraView({ full }) {

  // ── item page ──
  const it = itemAt(full);
  if (it) {
    const crumbs = [...crumbsOf(it)];
    const rel = [...new Set([...(it.related || []), ...(it.same_work_as || [])])].map(id => ITEM_BY_ID[id]).filter(Boolean)
      .map(r => ({ r, href: hrefOf(r) })).filter(x => x.href && x.href !== full);
    const meta = [it.deity, it.author, it.source].filter(Boolean).map(s => String(s).replace(/[।.]+$/, '')).join(' · ');
    return (
      <PublicShell>
        <PageHero glyph={glyphOf(it)} title={<Bi hi={it.title_hi} en={it.title_en} />} sub={meta ? <Bi hi={meta} en={meta} /> : undefined} />
        <Crumbs items={crumbs} />
        <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
          <Bi hi="यह पाठ संकलित है और अभी पूरी तरह प्रूफ़रीड नहीं हुआ है; वर्तनी या पाठ-भेद संभव हैं। शुद्ध उच्चारण और पाठ के लिए अपनी परंपरा के प्रामाणिक ग्रंथ या गुरु से मिलान करें।"
              en="This text is a compilation and has not yet been fully proofread; spelling or wording variants are possible. For correct pronunciation and wording, check your tradition's authentic book or your guru." />
        </p>
        {it.opening_line && <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--color-text-tertiary)' }}>{it.opening_line}</p>}
        <ReadingText text={stanzasOf(it.text)} />
        <ShareBar title={it.title_hi} path={full} text={it.text} />
        {it.colophon && <p style={{ margin: '10px 0 0', fontSize: '13px', color: 'var(--color-text-tertiary)', lineHeight: 1.7 }}>{it.colophon}</p>}
        <Block hi="उद्देश्य" en="Purpose" value={it.purpose} />
        <Block hi="सार" en="Summary" value={it.summary} />
        <Block hi="मुख्य बातें" en="Key points" value={it.summary_points} />
        <Block hi="भावार्थ" en="Meaning" value={it.meaning} />
        <Block hi="शब्दार्थ" en="Word meanings" value={it.word_meaning} />
        <Block hi="महत्त्व" en="Significance" value={it.significance} />
        <Block hi="जप / पाठ विधि" en="How to chant" value={it.practice} />
        <Block hi="लाभ (श्रद्धा और मान्यता के अनुसार)" en="Benefits (as believed by devotees)" value={it.benefits} />
        {rel.length > 0 && (
          <section style={sec}>
            <b style={hd}><Bi hi="यह भी पढ़ें" en="Also read" /></b>
            <p style={{ margin: '6px 0 0' }}>{rel.map(({ r, href }, k) => (<span key={r.id}>{k ? ' · ' : ''}<Link href={href} style={{ color: 'var(--color-text-info)' }}><Bi hi={r.title_hi} en={r.title_en} /></Link></span>))}</p>
          </section>
        )}
        <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href={crumbs.length ? crumbs[crumbs.length - 1].path : ROOT} style={{ color: 'var(--color-text-info)' }}><Bi hi="← इस समूह के सभी पाठ" en="← All texts in this group" /></Link></p>
      </PublicShell>
    );
  }

  // ── hub / group page ──
  const node = nodeByPath(full);
  if (!node || !publishedUnder(full).length) notFound();
  const kids = (node.children || []).map(c => nodeByPath(c.path)).filter(n => n && publishedUnder(n.path).length);
  const own = (node.item_ids || []).map(id => ITEM_BY_ID[id]).filter(isPublished);
  const parts = full.split('/').filter(Boolean); const crumbs = [];
  for (let k = 1; k <= parts.length; k++) { const p = '/' + parts.slice(0, k).join('/'); const n = nodeByPath(p); if (n) crumbs.push({ path: p, hi: n.label_hi, en: n.label_en }); }
  return (
    <PublicShell>
      <PageHero glyph={full.includes('/stotra') ? '🔱' : '📿'} title={<Bi hi={node.label_hi} en={node.label_en} />}
        sub={<Bi hi="पूरा पाठ, बड़े अक्षरों में — पूजा और जप के समय आसानी से पढ़ने के लिए।" en="Full text in large type — easy to read during puja and japa." />} />
      {crumbs.length > 1 && <Crumbs items={crumbs} />}
      {kids.length > 0 && (
        <div className="pub-tools">
          {kids.map(n => (
            <Link key={n.path} href={n.path} className="pub-tool">
              <span className="pub-glyph" aria-hidden="true">{n.path.includes('/stotra') ? '🔱' : '📿'}</span>
              <span><b><Bi hi={n.label_hi} en={n.label_en} /></b>
                <span className="d"><Bi hi={`${publishedUnder(n.path).length} पाठ`} en={`${publishedUnder(n.path).length} texts`} /></span></span>
            </Link>
          ))}
        </div>
      )}
      {own.length > 0 && (
        <div className="pub-tools" style={kids.length ? { marginTop: '16px' } : undefined}>
          {own.map(i => (
            <Link key={i.id} href={urlOf(i)} className="pub-tool">
              <span className="pub-glyph" aria-hidden="true">{glyphOf(i)}</span>
              <span><b><Bi hi={i.title_hi} en={i.title_en} /></b>
                {(i.purpose || i.deity) && <span className="d"><Bi hi={snippet(i.purpose || i.deity, 70)} en={snippet(i.purpose || i.deity, 70)} /></span>}</span>
            </Link>
          ))}
        </div>
      )}
      <p style={{ ...card, marginTop: '16px', fontSize: '13px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <Bi hi="ये पाठ संकलित हैं; पाठ-भेद और वर्तनी में अंतर संभव है। अपनी परंपरा या गुरु का पाठ भिन्न हो तो उसे ही अपनाएँ। लाभ और फल श्रद्धा और मान्यता पर आधारित हैं — ये चिकित्सा, कानूनी या वित्तीय सलाह नहीं हैं।"
            en="These texts are compiled; wording and spelling variants are possible. If your tradition or guru follows a different version, use that one. Benefits are matters of faith and belief — not medical, legal or financial advice." />
      </p>
      <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href="/aarti" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ आरती" en="→ Aartis" /></Link> · <Link href="/chalisa" style={{ color: 'var(--color-text-info)' }}><Bi hi="चालीसा" en="Chalisas" /></Link></p>
    </PublicShell>
  );
}
