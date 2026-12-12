'use client';
// app/hanuman-prashnavali/HanumanPrashnavali.jsx
// Hanuman Prashnavali — 49-cell chakra. Self-contained: no Supabase, no API, no login.
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from '@/components/PLink';   // v20.2.1: PLink = no prefetch (Vercel usage)
import { useUiLang, setSavedUiLang } from '@/lib/i18n';
import { data, T, CSS, DAILY_LIMIT, JAPA, OUTCOME_COLOR, readUsed, writeUsed, readSaved, writeSaved } from './shared';

export default function HanumanPrashnavali() {
  const lang = useUiLang();            // v20.2.1: the site-wide Hindi / English choice (header button, saved in the browser)
  const setLang = setSavedUiLang;      // the in-page button changes the same setting
  const [view, setView] = useState('triangle');
  const [selected, setSelected] = useState(null);
  const [used, setUsed] = useState(0);
  const [saved, setSaved] = useState(null);
  const [japa, setJapa] = useState(0);
  const [mainJapa, setMainJapa] = useState(0);
  const [copied, setCopied] = useState(false);
  const answerRef = useRef(null);
  const t = T[lang];

  const byN = useMemo(() => Object.fromEntries(data.answers.map((a) => [a.n, a])), []);
  const limitReached = used >= DAILY_LIMIT && selected === null;
  const gridDisabled = selected !== null || limitReached;
  const a = selected !== null ? byN[selected] : null;
  const cat = a ? data.categories[a.category] : null;

  useEffect(() => {
    setUsed(readUsed());
    setSaved(readSaved());
    if (window.innerWidth < 520) setView('table');
  }, []);

  useEffect(() => {
    if (selected !== null && answerRef.current) {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      answerRef.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
      answerRef.current.focus({ preventScroll: true });
    }
  }, [selected]);

  function pick(n) {
    if (gridDisabled) return;
    const next = used + 1;
    setSelected(n);
    setUsed(next);
    writeUsed(next);
    setJapa(0);
    setCopied(false);
  }

  function pickRandom() {
    if (gridDisabled) return;
    let n;
    try {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      n = (buf[0] % 49) + 1;
    } catch {
      n = Math.floor(Math.random() * 49) + 1;
    }
    pick(n);
  }

  function showSaved() {
    setSelected(saved);
    setJapa(0);
    setCopied(false);
  }

  function saveToday() {
    writeSaved(selected);
    setSaved(selected);
  }

  function reset() {
    setSelected(null);
    setJapa(0);
    setCopied(false);
  }

  const verse = a ? data.chaupais[a.chaupai] : null;
  const shareText = a
    ? `${t.shareHead} — ${t.answerFor} ${a.n}: ${a['title_' + lang]}\n${a[lang]}${a.upay_hi ? `\n${t.sourceUpay}: ${a['upay_' + lang]}` : ''}\n${typeof window !== 'undefined' ? window.location.href : ''}`
    : '';

  function shareWhatsApp() {
    if (!a) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener');
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="hpv-root">
      <style>{CSS}</style>

      <header className="hpv-hero">
        <button type="button" className="hpv-lang" onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} lang={lang === 'hi' ? 'en' : 'hi'}>
          {t.lang}
        </button>
        <div className="hpv-topbadge">{t.badgeTop}</div>
        <h1 className="hpv-title">{t.title}</h1>
        <p className="hpv-sub">{t.sub}</p>
        <p className="hpv-lead">{t.intro}</p>
      </header>
      <div className="hpv-stats">
        {t.stats.map(([b, s]) => <div className="hpv-stat" key={s}><b>{b}</b><span>{s}</span></div>)}
      </div>

      {saved !== null && selected === null && (
        <div className="hpv-saved" role="status">
          <span>{t.savedBanner} <strong>{saved}</strong></span>
          <button type="button" className="hpv-secondary" onClick={showSaved}>{t.viewAgain}</button>
        </div>
      )}

      <section className="hpv-card" aria-labelledby="hpv-dhyan">
        <h2 id="hpv-dhyan" className="hpv-h2">{t.stepTitle}</h2>
        <p className="hpv-p">{t.stepBody}</p>
        <div className="hpv-mini">
          {t.mini.map(([h, b], i) => (
            <div key={h}><strong>{i + 1}. {h}</strong>{b}</div>
          ))}
        </div>
        <p className="hpv-mantra-line" lang="hi">{data.dhyan_mantra.text}</p>
        <p className="hpv-opt">{t.optional}</p>
      </section>

      <section className="hpv-card" aria-labelledby="hpv-choose">
        <div className="hpv-choose-head">
          <h2 id="hpv-choose" className="hpv-h2">{t.chakra}</h2>
          <div className="hpv-views" role="group" aria-label="view">
            <button type="button" aria-pressed={view === 'triangle'} onClick={() => setView('triangle')}>{t.viewTriangle}</button>
            <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>{t.viewTable}</button>
            <button type="button" aria-pressed={view === 'yantra'} onClick={() => setView('yantra')}>{t.viewYantra}</button>
          </div>
        </div>
        <p className="hpv-p">{t.chooseHint}</p>

        {limitReached ? (
          <div className="hpv-limit" role="status">
            <strong>{t.limitTitle}</strong>
            <span>{t.limitBody}</span>
          </div>
        ) : (
          <div className={'hpv-grid' + (view === 'triangle' ? ' hpv-tri' : '')}>
            {view === 'triangle' ? (
              data.layout.rows.map((row, ri) => (
                <div className="hpv-row" key={ri}>
                  {row.map((n) => (
                    <Cell key={n} n={n} picked={selected === n} disabled={gridDisabled} onPick={pick} label={`${t.answerFor} ${n}`} />
                  ))}
                </div>
              ))
            ) : (
              <div className={'hpv-table' + (view === 'yantra' ? ' hpv-yantra' : '')}>
                {Array.from({ length: 49 }, (_, i) => i + 1).map((n) => (
                  <Cell key={n} n={n} picked={selected === n} disabled={gridDisabled} onPick={pick} label={`${t.answerFor} ${n}`} />
                ))}
              </div>
            )}
          </div>
        )}

        <div className="hpv-foot">
          <button type="button" className="hpv-secondary" onClick={pickRandom} disabled={gridDisabled}>{t.random}</button>
          <span className="hpv-used">{t.askedToday}: {Math.min(used, DAILY_LIMIT)}/{DAILY_LIMIT}</span>
        </div>
      </section>

      <div aria-live="polite">
        {a && (
          <section className="hpv-answer" ref={answerRef} tabIndex={-1} aria-labelledby="hpv-ans-title">
            <div className="hpv-ans-top">
              <div className="hpv-ans-num" aria-hidden="true">{a.n}</div>
              <div>
                <div className="hpv-ans-meta">
                  <span>{t.answerFor} {a.n}</span>
                  <span>•</span>
                  <span>{cat[lang]}</span>
                  <span className="hpv-badge" style={{ color: OUTCOME_COLOR[a.outcome], borderColor: OUTCOME_COLOR[a.outcome] }}>
                    {data.outcomes[a.outcome][lang]}
                  </span>
                </div>
                <h2 id="hpv-ans-title" className="hpv-ans-title" lang={lang}>{a['title_' + lang]}</h2>
              </div>
            </div>

            <h3 className="hpv-h3">{t.fal}</h3>
            <p className="hpv-ans-text" lang={lang}>{a[lang]}</p>

            <h3 className="hpv-h3">{t.detail}</h3>
            <p className="hpv-detail" lang={lang}>{a['detail_' + lang]}</p>

            <h3 className="hpv-h3">{t.verse}</h3>
            <blockquote className="hpv-verse">
              <b lang="hi">{verse.text}</b>
              <span lang={lang}>{verse['meaning_' + lang]}</span>
            </blockquote>

            <h3 className="hpv-h3">{t.guide}</h3>
            {a.upay_hi && <p className="hpv-upay"><strong>{t.sourceUpay}:</strong> {a['upay_' + lang]}</p>}
            <ul className="hpv-list">
              {cat['guidance_' + lang].map((g) => <li key={g}>{g}</li>)}
            </ul>

            <div className="hpv-japa">
              <strong>{t.japaTitle}</strong>
              <p className="hpv-p" style={{ margin: '.2rem 0 0' }}>{t.japaBody}: <span lang={lang === 'hi' ? 'hi' : 'en'}>{lang === 'hi' ? JAPA.mantra : JAPA.mantra_en}</span></p>
              <div className="hpv-dots" aria-hidden="true">
                {Array.from({ length: JAPA.count }, (_, i) => <i key={i} className={i < japa ? 'on' : ''} />)}
              </div>
              {japa < JAPA.count ? (
                <button type="button" className="hpv-secondary" onClick={() => setJapa((j) => Math.min(j + 1, JAPA.count))}>
                  {t.japaTap} ({japa}/{JAPA.count})
                </button>
              ) : (
                <p className="hpv-upay" role="status"><strong>॥ {JAPA.mantra} ॥</strong> {t.japaDone}</p>
              )}
            </div>

            <div className="hpv-actions">
              <button type="button" className="hpv-primary" onClick={reset}>{t.newQ}</button>
              <button type="button" className="hpv-secondary" onClick={saveToday} disabled={saved === a.n}>{saved === a.n ? t.saved : t.save}</button>
              <button type="button" className="hpv-secondary" onClick={shareWhatsApp}>{t.share}</button>
              <button type="button" className="hpv-secondary" onClick={copyText}>{copied ? t.copied : t.copy}</button>
            </div>
          </section>
        )}
      </div>

      <section className="hpv-card" aria-labelledby="hpv-dir">
        <h2 id="hpv-dir" className="hpv-h2">{t.dirTitle}</h2>
        <p className="hpv-p">{t.dirBody}</p>
        <Link className="hpv-dirlink" href="/hanuman-prashnavali/all-guidance">{t.dirLink} →</Link>
      </section>

      <section className="hpv-card hpv-counter" aria-labelledby="hpv-counter-h">
        <h2 id="hpv-counter-h" className="hpv-h2">{t.counterTitle}</h2>
        <p className="hpv-mantra-line" lang="hi" style={{ display: 'inline-block' }}>॥ {JAPA.mantra} ॥</p>
        <p className="hpv-p">{t.counterBody}</p>
        <div className="hpv-count" aria-live="polite">{mainJapa} / 108</div>
        <div className="hpv-progress" role="progressbar" aria-label={lang === 'en' ? 'Chant progress' : 'जप की प्रगति'} aria-valuemin={0} aria-valuemax={108} aria-valuenow={mainJapa}><span style={{ width: `${(mainJapa / 108) * 100}%` }} /></div>
        <div className="hpv-actions" style={{ justifyContent: 'center', marginTop: 0 }}>
          <button type="button" className="hpv-primary" onClick={() => setMainJapa((c) => Math.min(c + 1, 108))} disabled={mainJapa >= 108}>{t.counterAdd}</button>
          <button type="button" className="hpv-secondary" onClick={() => setMainJapa(0)}>{t.counterReset}</button>
        </div>
        {mainJapa >= 108 && <p className="hpv-upay" role="status">{t.counterDone}</p>}
      </section>

      <section className="hpv-faq" aria-labelledby="hpv-faq-h">
        <h2 id="hpv-faq-h" className="hpv-h2">{t.faqTitle}</h2>
        {t.faq.map(([q, ans]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{ans}</p>
          </details>
        ))}
      </section>

      <section className="hpv-rules" aria-labelledby="hpv-rules-h">
        <h2 id="hpv-rules-h" className="hpv-h2">{t.rulesTitle}</h2>
        <ul>{t.rules.map((r) => <li key={r}>{r}</li>)}</ul>
        <p className="hpv-p">{t.days}</p>
        <p className="hpv-disclaimer">{t.disclaimer}</p>
      </section>
    </div>
  );
}

function Cell({ n, picked, disabled, onPick, label }) {
  return (
    <button
      type="button"
      className={'hpv-cell' + (picked ? ' is-picked' : '')}
      onClick={() => onPick(n)}
      disabled={disabled}
      aria-pressed={picked}
      aria-label={label}
    >
      {n}
    </button>
  );
}
