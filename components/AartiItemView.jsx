import Link from '@/components/PLink';
import ArticleLd from '@/components/ArticleLd';
import { trail } from '@/lib/crumbs';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import ReadingText from '@/components/ReadingText';
import ShareBar from '@/components/ShareBar';
import { AARTIS, aartiHref } from '@/lib/aarti';

// components/AartiItemView.jsx — one aarti or chalisa (v20.3: shared by /aarti/[slug] and /chalisa/[slug]; previous / next stay inside the same kind)
export default function AartiItemView({ a }) {
  const isChalisa = a.kind === 'chalisa';
  const list = AARTIS.filter(x => (x.kind === 'chalisa') === isChalisa);
  const i = list.findIndex(x => x.slug === a.slug), prev = list[(i + list.length - 1) % list.length], next = list[(i + 1) % list.length];
  return (
    <PublicShell>
      <ArticleLd title={`${a.hi} — ${a.en}`} path={aartiHref(a)} />
      <PageHero crumbs={trail(isChalisa ? '/chalisa' : '/aarti', { hi: a.hi, en: a.en })} glyph={a.kind === 'chalisa' ? '🕉' : '🪔'} title={<Bi hi={a.hi} en={a.en} />}
        sub={<Bi hi={[a.deity.hi, a.days.hi, `रचना: ${a.by.hi}`].filter(Boolean).join(' · ')} en={[a.deity.en, a.days.en, `By: ${a.by.en}`].filter(Boolean).join(' · ')} />} />
      <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}><Bi hi={a.note.hi} en={a.note.en} /></p>
      <ReadingText text={a.text} />
      <ShareBar title={a.hi} path={aartiHref(a)} text={a.text.map(st => st.join('\n')).join('\n\n')} />
      {a.about && (a.about.meaning || a.about.benefits) && (
        <section style={{ ...card, marginTop: '14px', fontSize: '14px', lineHeight: 1.8, color: 'var(--color-text-secondary)' }}>
          {a.about.meaning && (<>
            <b style={{ color: 'var(--color-text-primary)' }}><Bi hi="मुख्य भाव" en="Main theme" /></b>
            <p style={{ margin: '4px 0 12px' }}><Bi hi={a.about.meaning.hi} en={a.about.meaning.en} /></p>
          </>)}
          {a.about.benefits && (<>
            <b style={{ color: 'var(--color-text-primary)' }}><Bi hi="पाठ के लाभ (श्रद्धा और मान्यता के अनुसार)" en="Benefits of reciting (as believed by devotees)" /></b>
            <p style={{ margin: '4px 0 0' }}><Bi hi={a.about.benefits.hi} en={a.about.benefits.en} /></p>
          </>)}
        </section>
      )}
      {/* the aarti how-to (lamp, plate, bell) is for aartis only — v19.4 */}
      {a.kind !== 'chalisa' && (
        <section style={{ ...card, marginTop: '14px', fontSize: '13px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <b style={{ color: 'var(--color-text-primary)' }}><Bi hi="आरती कैसे करें" en="How to offer the aarti" /></b>
        <p style={{ margin: '6px 0 0' }}><Bi hi="दीपक (घी या तेल का) और कपूर जलाएँ, थाली में फूल और अक्षत रखें। इष्टदेव के सामने थाली को घड़ी की दिशा में, चरणों से मुख तक घुमाते हुए गाएँ; घंटी या ताली बजा सकते हैं। आरती के बाद थाली पर हाथ फेरकर आँखों से लगाएँ और प्रसाद बाँटें।" en="Light a lamp (ghee or oil) and camphor, and keep flowers and rice on the plate. Sing while moving the plate clockwise before the deity, from the feet up to the face; a bell or clapping may accompany it. Afterwards pass your hands over the flame and touch your eyes, then share the prasad." /></p>
      </section>
      )}
      <nav aria-label="Prev next" style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginTop: '14px', fontSize: '14px' }}>
        <Link href={aartiHref(prev)} style={{ color: 'var(--color-text-secondary)' }}>← <Bi hi={prev.hi} en={prev.en} /></Link>
        <Link href={aartiHref(next)} style={{ color: 'var(--color-text-secondary)', textAlign: 'right' }}><Bi hi={next.hi} en={next.en} /> →</Link>
      </nav>
      <p style={{ marginTop: '12px', fontSize: '14px' }}><Link href={isChalisa ? '/chalisa' : '/aarti'} style={{ color: 'var(--color-text-info)' }}>{isChalisa ? <Bi hi="← सभी चालीसा" en="← All chalisas" /> : <Bi hi="← सभी आरती" en="← All aartis" />}</Link></p>
    </PublicShell>
  );
}
