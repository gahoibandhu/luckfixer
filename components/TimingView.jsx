// components/TimingView.jsx — /rahu-kaal, /choghadiya and /muhurat (v20.3). One view, three pages (kind = 'rahu' | 'cho' | 'muhurat').
// Same engine and the same city list as /panchang (lib/panchang.js + lib/panchang-engine.js): nothing new is calculated or invented here.
// Server component, reads ?city=; cached at the CDN like /panchang (next.config.js PUBLIC_DYNAMIC_PAGES).
import Link from '@/components/PLink';
import PageHero from '@/components/PageHero';
import PublicShell, { card } from '@/components/PublicShell';
import Bi from '@/components/Bi';
import { buildPanchang, inRange } from '@/lib/panchang-engine';
import { CITIES, cityBySlug, dayTimings, fmt } from '@/lib/panchang';
import { VAAR } from '@/lib/public-content';
import { todayIST } from '@/lib/rashifal';
import { formatDateLong } from '@/lib/date-format';

const Q = { good: ['var(--color-text-success)', 'शुभ', 'Good'], neutral: ['var(--color-text-secondary)', 'सामान्य', 'Neutral'], avoid: ['var(--color-text-danger)', 'अशुभ', 'Avoid'] };
const addDay = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const range = (r) => `${fmt(r.from)} – ${fmt(r.to)}`;
// the parts of [from,to] that are NOT inside `cut` (all in minutes)
const without = (a, cut) => {
  if (cut.to <= a.from || cut.from >= a.to) return [a];
  const out = [];
  if (cut.from > a.from) out.push({ from: a.from, to: cut.from });
  if (cut.to < a.to) out.push({ from: cut.to, to: a.to });
  return out;
};

const CONTENT = {
  rahu: {
    glyph: '☊', path: '/rahu-kaal',
    title: { hi: 'आज का राहुकाल', en: "Today's Rahu Kaal" },
    sub: { hi: 'अपने शहर के सूर्योदय के अनुसार राहुकाल, यमगण्ड और गुलिक काल', en: 'Rahu Kaal, Yamaganda and Gulika Kaal by your city’s own sunrise' },
    faq: [
      { q: { hi: 'राहुकाल क्या है?', en: 'What is Rahu Kaal?' },
        a: { hi: 'सूर्योदय से सूर्यास्त तक के समय को आठ बराबर हिस्सों में बाँटने पर एक हिस्सा राहु का माना जाता है। वार के अनुसार यह हिस्सा बदलता है। परंपरा में इस अवधि में कोई नया शुभ कार्य शुरू करने से बचा जाता है।', en: 'Divide the time from sunrise to sunset into eight equal parts; one part, which changes with the weekday, is taken as Rahu’s. By tradition a new auspicious undertaking is not begun in it.' } },
      { q: { hi: 'राहुकाल हर शहर में अलग क्यों होता है?', en: 'Why is Rahu Kaal different in each city?' },
        a: { hi: 'क्योंकि सूर्योदय और सूर्यास्त का समय शहर के अक्षांश-देशांतर पर निर्भर है। इसीलिए ऊपर अपना शहर चुनें।', en: 'Because sunrise and sunset depend on the latitude and longitude of the place. That is why you should pick your city above.' } },
      { q: { hi: 'क्या राहुकाल में पूजा-पाठ या जप भी मना है?', en: 'Are puja or japa also forbidden in Rahu Kaal?' },
        a: { hi: 'आम मान्यता यह है कि नया कार्य, यात्रा का आरंभ या कोई सौदा टाला जाए। चल रहे पाठ, जप या पूजा पर रोक नहीं मानी जाती। अपने परिवार या पंडित की परंपरा का पालन करें।', en: 'The common belief is to avoid starting new work, a journey or a deal. Ongoing recitation, japa or puja is not considered barred. Follow your family’s or priest’s tradition.' } },
    ],
  },
  cho: {
    glyph: '⌛', path: '/choghadiya',
    title: { hi: 'आज का चौघड़िया', en: "Today's Choghadiya" },
    sub: { hi: 'दिन के आठ चौघड़िया — शुभ, अमृत, लाभ, चल, रोग, काल और उद्वेग — अपने शहर के लिए', en: 'The eight day choghadiyas — Shubh, Amrit, Labh, Chal, Rog, Kaal and Udveg — for your city' },
    faq: [
      { q: { hi: 'चौघड़िया क्या है?', en: 'What is Choghadiya?' },
        a: { hi: 'सूर्योदय से सूर्यास्त के समय को आठ बराबर हिस्सों में बाँटकर हर हिस्से का एक नाम दिया जाता है। शुभ, अमृत और लाभ अच्छे माने जाते हैं, चल सामान्य, और रोग, काल व उद्वेग से बचा जाता है।', en: 'The time from sunrise to sunset is divided into eight equal parts, each with a name. Shubh, Amrit and Labh are considered good, Chal is neutral, and Rog, Kaal and Udveg are avoided.' } },
      { q: { hi: 'पहला चौघड़िया वार के हिसाब से क्यों बदलता है?', en: 'Why does the first choghadiya change with the weekday?' },
        a: { hi: 'क्रम तय है; हर वार उसमें अलग जगह से शुरू होता है (रविवार उद्वेग से, सोमवार अमृत से, मंगलवार रोग से, बुधवार लाभ से, गुरुवार शुभ से, शुक्रवार चल से, शनिवार काल से)।', en: 'The sequence is fixed; each weekday starts at a different place in it (Sunday at Udveg, Monday Amrit, Tuesday Rog, Wednesday Labh, Thursday Shubh, Friday Chal, Saturday Kaal).' } },
      { q: { hi: 'रात का चौघड़िया क्यों नहीं दिअकाउंट?', en: 'Why is the night choghadiya not shown?' },
        a: { hi: 'क्योंकि रात के चौघड़िया के क्रम पर अलग-अलग पंचांग एकमत नहीं हैं। हम वही दिअकाउंट हैं जिस पर सहमति है।', en: 'Because almanacs do not agree on the sequence of the night choghadiya. We show only what is agreed.' } },
    ],
  },
  muhurat: {
    glyph: '✦', path: '/muhurat',
    title: { hi: 'आज का शुभ मुहूर्त', en: "Today's Shubh Muhurat" },
    sub: { hi: 'अभिजित मुहूर्त और दिन के शुभ समय — राहुकाल को छोड़कर, अपने शहर के लिए', en: 'Abhijit Muhurta and the good times of the day, outside Rahu Kaal, for your city' },
    faq: [
      { q: { hi: 'आज के शुभ समय कैसे निकाले गए हैं?', en: 'How are the good times of today found?' },
        a: { hi: 'दिन के आठ चौघड़िया में से शुभ, अमृत और लाभ के समय लिए गए हैं, और उनमें से राहुकाल का हिस्सा हटा दिया गया है। साथ में अभिजित मुहूर्त दिखाया गया है।', en: 'From the eight day choghadiyas the Shubh, Amrit and Labh slots are taken, and the part that falls in Rahu Kaal is removed. The Abhijit Muhurta is shown with them.' } },
      { q: { hi: 'क्या यह विवाह या गृह-प्रवेश का मुहूर्त है?', en: 'Is this a muhurat for a wedding or griha pravesh?' },
        a: { hi: 'नहीं। विवाह, गृह-प्रवेश जैसे बड़े संस्कारों का मुहूर्त तिथि, नक्षत्र, लग्न आदि देखकर पंडित तय करते हैं। यहाँ रोज़ के छोटे कामों के लिए सामान्य शुभ समय दिए गए हैं।', en: 'No. The muhurat for a wedding or griha pravesh is set by a priest after checking tithi, nakshatra, lagna and more. Here are the general good times for everyday tasks.' } },
      { q: { hi: 'क्या अभिजित मुहूर्त हर दिन मान्य है?', en: 'Is the Abhijit Muhurta valid every day?' },
        a: { hi: 'दिन के मध्य का यह समय आम तौर पर शुभ माना जाता है, पर कुछ पंचांग बुधवार को इसे नहीं मानते। अपनी परंपरा के अनुसार देखें।', en: 'This midday time is generally considered auspicious, but some almanacs do not accept it on Wednesdays. Go by your own tradition.' } },
    ],
  },
};

function CitySelect({ path, city }) {
  return (
    <form method="get" action={path} style={{ ...card, display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '14px' }}>
      <label style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}><Bi hi="शहर" en="City" /><br />
        <select name="city" defaultValue={city.slug} style={{ minWidth: '170px' }}>{CITIES.map(c => <option key={c.slug} value={c.slug}>{c.hi} / {c.en}</option>)}</select></label>
      <button type="submit" style={{ padding: '8px 14px', cursor: 'pointer' }}><Bi hi="देखें" en="Show" /></button>
    </form>
  );
}

const Slot = ({ label, r, color }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '9px 0', borderTop: '0.5px solid var(--color-border-tertiary)', fontSize: '15px' }}>
    <span style={{ color: 'var(--color-text-primary)' }}>{label}</span>
    <b style={{ color }}>{range(r)}</b>
  </div>
);

export default function TimingView({ kind, citySlug }) {
  const C = CONTENT[kind];
  const iso = todayIST().iso;
  const [y, m, d] = iso.split('-').map(Number);
  const city = cityBySlug(citySlug) || CITIES[0];
  const pc = inRange(y) ? buildPanchang(y, m, d, city) : null;
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: C.faq.map(f => ({ '@type': 'Question', name: f.q.en, acceptedAnswer: { '@type': 'Answer', text: f.a.en } })) };

  // the next seven days (Rahu Kaal page)
  const week = pc && kind === 'rahu' ? Array.from({ length: 7 }, (_, i) => {
    const di = addDay(iso, i); const [yy, mm, dd] = di.split('-').map(Number);
    const wd = new Date(Date.UTC(yy, mm - 1, dd)).getUTCDay();
    return { iso: di, y: yy, m: mm, d: dd, wd, t: dayTimings(yy, mm, dd, wd, city.lat, city.lng) };
  }) : [];
  // good windows outside Rahu Kaal (muhurat page)
  const good = pc && kind === 'muhurat' ? pc.dayCho.filter(c => c.q === 'good').flatMap(c => without({ from: c.from, to: c.to }, pc.rahukaal).map(w => ({ ...w, hi: c.hi, en: c.en }))).filter(w => w.to - w.from >= 1) : [];

  return (
    <PublicShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero glyph={C.glyph} title={<Bi hi={C.title.hi} en={C.title.en} />} sub={<Bi hi={C.sub.hi} en={C.sub.en} />} />
      <CitySelect path={C.path} city={city} />

      {!pc ? (
        <p style={{ ...card, fontSize: '14px', color: 'var(--color-text-warning)' }}><Bi hi="हमारा पंचांग 2026 से 2028 तक की तारीखों के लिए है।" en="Our panchang covers 2026 to 2028." /></p>
      ) : (
        <>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--color-text-secondary)' }}>
            <b style={{ color: 'var(--color-text-primary)' }}><Bi hi={`${VAAR[pc.weekday].hi}, ${formatDateLong(y, m, d, 'hi')}`} en={`${VAAR[pc.weekday].en}, ${formatDateLong(y, m, d, 'en')}`} /></b> · <Bi hi={city.hi} en={city.en} /> · <Bi hi={`सूर्योदय ${fmt(pc.sunrise)} · सूर्यास्त ${fmt(pc.sunset)}`} en={`Sunrise ${fmt(pc.sunrise)} · Sunset ${fmt(pc.sunset)}`} />
          </p>

          {kind === 'rahu' && (
            <>
              <section style={{ ...card, marginBottom: '14px', borderColor: 'var(--color-text-danger)' }}>
                <h2 style={{ fontSize: '15px', margin: '0 0 4px', color: 'var(--color-text-primary)' }}><Bi hi="आज का राहुकाल" en="Rahu Kaal today" /></h2>
                <p style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: 'var(--color-text-danger)' }}>{range(pc.rahukaal)}</p>
                <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--color-text-secondary)' }}><Bi hi="इस दौरान नया शुभ कार्य शुरू करने से बचें।" en="Avoid starting anything new and auspicious in this time." /></p>
              </section>
              <section style={{ ...card, marginBottom: '14px' }}>
                <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: 'var(--color-text-primary)' }}><Bi hi="आज के अन्य अशुभ काल" en="The other inauspicious periods today" /></h2>
                <Slot label={<Bi hi="यमगण्ड" en="Yamaganda" />} r={pc.yamaganda} color="var(--color-text-danger)" />
                <Slot label={<Bi hi="गुलिक काल" en="Gulika Kaal" />} r={pc.gulika} color="var(--color-text-danger)" />
              </section>
              <section style={{ ...card, marginBottom: '14px' }}>
                <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: 'var(--color-text-primary)' }}><Bi hi="अगले 7 दिनों का राहुकाल" en="Rahu Kaal for the next 7 days" /></h2>
                {week.map(w => (
                  <div key={w.iso} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '8px 0', borderTop: '0.5px solid var(--color-border-tertiary)', fontSize: '14px' }}>
                    <span style={{ color: 'var(--color-text-primary)' }}><Bi hi={`${VAAR[w.wd].hi}, ${formatDateLong(w.y, w.m, w.d, 'hi')}`} en={`${VAAR[w.wd].en}, ${formatDateLong(w.y, w.m, w.d, 'en')}`} /></span>
                    <b style={{ color: 'var(--color-text-danger)' }}>{range(w.t.rahukaal)}</b>
                  </div>
                ))}
              </section>
            </>
          )}

          {kind === 'cho' && (
            <section style={{ ...card, marginBottom: '14px' }}>
              <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: 'var(--color-text-primary)' }}><Bi hi="दिन का चौघड़िया" en="Day Choghadiya" /></h2>
              {pc.dayCho.map((c, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '9px 0', borderTop: i ? '0.5px solid var(--color-border-tertiary)' : 'none', fontSize: '15px' }}>
                  <span style={{ color: 'var(--color-text-primary)', minWidth: '80px' }}><Bi hi={c.hi} en={c.en} /></span>
                  <span style={{ color: 'var(--color-text-secondary)' }}>{range(c)}</span>
                  <span style={{ color: Q[c.q][0], minWidth: '60px', textAlign: 'right', fontSize: '13px', fontWeight: 600 }}><Bi hi={Q[c.q][1]} en={Q[c.q][2]} /></span>
                </div>
              ))}
              <p style={{ margin: '8px 0 0', fontSize: '12px', color: 'var(--color-text-tertiary)' }}><Bi hi="रात का चौघड़िया हम नहीं दिअकाउंट, क्योंकि उसके क्रम पर अलग-अलग पंचांग एकमत नहीं हैं।" en="We do not show the night choghadiya, because almanacs do not agree on its sequence." /></p>
            </section>
          )}

          {kind === 'muhurat' && (
            <>
              <section style={{ ...card, marginBottom: '14px', borderColor: 'var(--color-text-success)' }}>
                <h2 style={{ fontSize: '15px', margin: '0 0 4px', color: 'var(--color-text-primary)' }}><Bi hi="अभिजित मुहूर्त" en="Abhijit Muhurta" /></h2>
                <p style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: 'var(--color-text-success)' }}>{range(pc.abhijit)}</p>
              </section>
              <section style={{ ...card, marginBottom: '14px' }}>
                <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: 'var(--color-text-primary)' }}><Bi hi="आज के शुभ समय (राहुकाल छोड़कर)" en="Good times today (outside Rahu Kaal)" /></h2>
                {good.length === 0
                  ? <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-text-secondary)' }}><Bi hi="आज कोई पूरा शुभ चौघड़िया राहुकाल से बाहर नहीं है।" en="No good choghadiya falls wholly outside Rahu Kaal today." /></p>
                  : good.map((w, i) => <Slot key={i} label={<Bi hi={w.hi} en={w.en} />} r={w} color="var(--color-text-success)" />)}
              </section>
              <section style={{ ...card, marginBottom: '14px' }}>
                <h2 style={{ fontSize: '15px', margin: '0 0 6px', color: 'var(--color-text-primary)' }}><Bi hi="इनसे बचें" en="Avoid" /></h2>
                <Slot label={<Bi hi="राहुकाल" en="Rahu Kaal" />} r={pc.rahukaal} color="var(--color-text-danger)" />
                <Slot label={<Bi hi="यमगण्ड" en="Yamaganda" />} r={pc.yamaganda} color="var(--color-text-danger)" />
                {pc.dayCho.filter(c => c.q === 'avoid').map((c, i) => <Slot key={i} label={<Bi hi={`${c.hi} चौघड़िया`} en={`${c.en} choghadiya`} />} r={c} color="var(--color-text-danger)" />)}
              </section>
            </>
          )}

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '0 0 14px' }}>
            {[['/panchang', 'पूरा पंचांग', 'Full panchang'], ...[['/rahu-kaal', 'राहुकाल', 'Rahu Kaal'], ['/choghadiya', 'चौघड़िया', 'Choghadiya'], ['/muhurat', 'शुभ मुहूर्त', 'Shubh Muhurat']].filter(x => x[0] !== C.path)].map(([h, hi, en]) => (
              <Link key={h} href={city.slug === CITIES[0].slug ? h : `${h}?city=${city.slug}`} className="pub-btn pub-btn-line" style={{ minHeight: '40px', fontSize: '13px', color: 'var(--color-text-primary)', border: '1px solid var(--color-border-secondary)' }}><Bi hi={hi} en={en} /></Link>
            ))}
          </div>
        </>
      )}

      <section className="pub-faq" style={{ marginTop: '6px' }}>
        {C.faq.map((f, i) => <details key={i}><summary><Bi hi={f.q.hi} en={f.q.en} /></summary><p><Bi hi={f.a.hi} en={f.a.en} /></p></details>)}
      </section>
      <p style={{ ...card, marginTop: '14px', fontSize: '12.5px', lineHeight: 1.75, color: 'var(--color-text-secondary)' }}>
        <Bi hi="समय चुने गए शहर के सूर्योदय-सूर्यास्त से निकले हैं और भारतीय मानक समय (IST) में हैं। अलग-अलग पंचांगों में एक-दो मिनट का फ़र्क़ हो सकता है; महत्वपूर्ण कार्यों के लिए अपने स्थानीय पंडित या पंचांग से भी मिला लें।"
            en="Times come from the chosen city’s sunrise and sunset and are in Indian Standard Time (IST). Almanacs can differ by a minute or two; for important matters also check with your local priest or almanac." />
      </p>
    </PublicShell>
  );
}
