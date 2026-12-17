// app/vrat-katha/page.jsx — the Vrat Katha Sangrah: 51 kathas in seven groups (v20.8).
import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import { KATHA_GROUPS, kathaHref } from '@/lib/vrat-kathas';

export const metadata = {
  title: 'व्रत कथा संग्रह — 51 व्रत-पर्व की कथाएँ, पूजा विधि सहित | Vrat Katha Sangrah',
  description: 'सोमवार, शनिवार, संतोषी माता, सत्यनारायण, करवा चौथ, दीपावली, एकादशी, महाशिवरात्रि और अन्य 51 व्रत-पर्व की कथाएँ पूजा विधि और फल सहित। 51 vrat and festival kathas in Hindi with puja vidhi.',
  alternates: { canonical: '/vrat-katha' },
};

export default function VratKathaIndex() {
  const total = KATHA_GROUPS.reduce((n, g) => n + g.items.length, 0);
  return (
    <PublicShell>
      <PageHero glyph="📖" title={<Bi hi="व्रत कथा संग्रह" en="Vrat Katha Sangrah" />}
        sub={<Bi hi={`${total} प्रमुख व्रत-पर्व की कथाएँ, पूजा विधि और फल सहित`} en={`${total} vrat and festival kathas, with puja vidhi and its fruit`} />} />
      {KATHA_GROUPS.map(g => (
        <section key={g.hi} style={{ marginBottom: '18px' }}>
          <h2 style={{ fontSize: '16px', margin: '0 0 8px', color: 'var(--color-text-primary)' }}>{g.hi}</h2>
          <div className="pub-tools">
            {g.items.map(k => (
              <Link key={k.slug} href={kathaHref(k)} className="pub-tool">
                <span className="pub-glyph" aria-hidden="true">📖</span>
                <span><b>{k.title_hi}</b><span className="d">{[k.facts['देवता'] || k.facts['देवी'], k.facts['तिथि'] || k.facts['दिन']].filter(Boolean).join(' · ')}</span></span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <p style={{ ...card, fontSize: '13px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <Bi hi="ये कथाएँ पारंपरिक हैं। अलग-अलग क्षेत्रों और परिवारों में कथा और विधि का रूप थोड़ा भिन्न मिलता है; अपनी परंपरा का पालन करें।" en="These are traditional accounts. The katha and the vidhi differ a little between regions and families; follow your own tradition." />
      </p>
      <p style={{ marginTop: '14px', fontSize: '14px' }}><Link href="/vrat" style={{ color: 'var(--color-text-info)' }}><Bi hi="→ व्रत विधि (एकादशी, पूर्णिमा, अमावस्या, प्रदोष, श्राद्ध)" en="→ Vrat vidhi (Ekadashi, Purnima, Amavasya, Pradosh, Shraddh)" /></Link></p>
    </PublicShell>
  );
}
