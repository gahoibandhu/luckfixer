'use client';
// app/hanuman-prashnavali/all-guidance/AllGuidance.jsx
import { useEffect, useMemo, useState } from 'react';
import Link from '@/components/PLink';
import { useUiLang, setSavedUiLang } from '@/lib/i18n';
import { data, T, CSS, OUTCOME_COLOR } from '../shared';

export default function AllGuidance() {
  const lang = useUiLang();
  const setLang = setSavedUiLang;
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const t = T[lang];

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category');
    if (c && (c === 'all' || data.categories[c])) setCategory(c);
  }, []);

  function choose(c) {
    setCategory(c);
    const url = c === 'all' ? window.location.pathname : `${window.location.pathname}?category=${c}`;
    window.history.replaceState(null, '', url);
  }

  const counts = useMemo(() => {
    const m = { all: data.answers.length };
    for (const a of data.answers) m[a.category] = (m[a.category] || 0) + 1;
    return m;
  }, []);
  const norm = (v) => String(v).toLowerCase().replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d)));
  const needle = norm(query.trim());
  const list = data.answers.filter((a) => {
    if (category !== 'all' && a.category !== category) return false;
    if (!needle) return true;
    const hay = norm([a.n, a.title_hi, a.title_en, a.hi, a.en, a.detail_hi, a.detail_en, data.categories[a.category].hi, data.categories[a.category].en].join(' '));
    return hay.includes(needle);
  });

  return (
    <div className="hpv-root">
      <style>{CSS}</style>
      <header>
        <div className="hpv-head-row">
          <h1 className="hpv-title">{t.dirTitle}</h1>
          <button type="button" className="hpv-lang" onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} lang={lang === 'hi' ? 'en' : 'hi'}>{t.lang}</button>
        </div>
        <p className="hpv-lead">{t.dirBody}</p>
        <Link className="hpv-dirlink" href="/hanuman-prashnavali">← {t.back}</Link>
      </header>

      <input
        type="search"
        className="hpv-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.searchPh}
        aria-label={t.searchLabel}
      />
      <div className="hpv-cats" role="group" aria-label="category">
        <button type="button" className="hpv-cat" aria-pressed={category === 'all'} onClick={() => choose('all')}>{t.all} {counts.all}</button>
        {Object.entries(data.categories).map(([k, v]) => (
          <button key={k} type="button" className="hpv-cat" aria-pressed={category === k} onClick={() => choose(k)}>
            {v[lang]} {counts[k] || 0}
          </button>
        ))}
      </div>

      <p className="hpv-shown" role="status">{t.shown}: {list.length} / {data.answers.length}</p>
      {list.length === 0 && <p className="hpv-p">{t.noMatch}</p>}
      <div>
        {list.map((a) => (
          <article key={a.n} className="hpv-list-card">
            <div className="hpv-list-n" aria-hidden="true">{a.n}</div>
            <div className="hpv-list-body">
              <h2 className="hpv-h2" style={{ marginBottom: 0 }}>
                {t.answerFor} {a.n}: {a['title_' + lang]}{' '}
                <span className="hpv-badge" style={{ color: OUTCOME_COLOR[a.outcome], borderColor: OUTCOME_COLOR[a.outcome] }}>{data.outcomes[a.outcome][lang]}</span>
              </h2>
              <p lang={lang}><strong>{a[lang]}</strong></p>
              {a.upay_hi && <p><strong>{t.sourceUpay}:</strong> {a['upay_' + lang]}</p>}
              <p lang="hi">{data.chaupais[a.chaupai].text}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="hpv-disclaimer">{t.disclaimer}</p>
    </div>
  );
}
