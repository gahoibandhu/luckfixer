'use client';
// components/SearchOverlay.jsx — instant search over every spiritual page and text on the site (loaded on first open).
// Data: /search-index.json (titles + search words, built by scripts/build-search-index.mjs; served from the CDN, matched in the browser: no server call per keystroke).
// Keys: ↑ ↓ move, Enter opens, Esc closes. "See all results" opens /search?q=… (full-text search of chalisa/aarti/katha/vidhi).
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Bi from '@/components/Bi';
import { useUiLang } from '@/lib/i18n';
import { prepareIndex, quickSearch, SEARCH_TYPES } from '@/lib/site-search';
import { useAuthed } from '@/components/ChatLink';
import { loginUrl } from '@/lib/nav';

const POPULAR = [['हनुमान चालीसा', 'hanuman chalisa'], ['राम शलाका', 'ram shalaka'], ['हनुमान प्रश्नावली', 'hanuman prashnavali'], ['आज का पंचांग', 'aaj ka panchang'], ['राहु काल', 'rahu kaal'], ['एकादशी', 'ekadashi'], ['शिव आरती', 'shiv aarti'], ['राशिफल', 'rashifal']];
const RECENT_KEY = 'ab_recent_search';
let cached = null;   // the index is fetched once per page visit
let loading = null;
function loadIndex() {
  if (cached) return Promise.resolve(cached);
  if (!loading) loading = fetch('/search-index.json').then(r => r.json()).then(d => (cached = prepareIndex(d.items || []))).catch(e => { loading = null; throw e; });
  return loading;
}
// called when the pointer reaches the search button, so the code and the index are ready before the first key is typed
export function preload() { loadIndex().catch(() => {}); }

function readRecent() { try { return JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]').slice(0, 5); } catch { return []; } }
function writeRecent(q) { try { const l = [q, ...readRecent().filter(x => x !== q)].slice(0, 5); window.localStorage.setItem(RECENT_KEY, JSON.stringify(l)); } catch { /* private mode: no history */ } }

export default function SearchOverlay({ open, onClose }) {
  const router = useRouter();
  const en = useUiLang() === 'en';
  const authed = useAuthed();
  const [q, setQ] = useState('');
  const [prepared, setPrepared] = useState(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQ(''); setActive(0); setRecent(readRecent());
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    loadIndex().then(setPrepared).catch(() => setFailed(true));
    return () => { clearTimeout(t); document.body.style.overflow = prev; };
  }, [open]);

  const results = useMemo(() => (prepared ? quickSearch(prepared, q, 8) : []), [prepared, q]);
  useEffect(() => setActive(0), [q]);

  if (!open) return null;
  const go = (u) => { if (q.trim()) writeRecent(q.trim()); onClose(); router.push(u); };
  const all = `/search?q=${encodeURIComponent(q.trim())}`;
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (results[active]) go(results[active].u); else if (q.trim()) go(all); }
  };
  const label = (t) => { const x = SEARCH_TYPES[t]; return x ? `${x.glyph} ${en ? x.en : x.hi}` : ''; };

  return (
    <>
      <div className="sx-scrim" onClick={onClose} />
      <div className="sx-search" role="dialog" aria-modal="true" aria-label="Search" onKeyDown={onKey}>
        <div className="sx-sbar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} type="search" autoComplete="off" autoCorrect="off" spellCheck="false" enterKeyHint="search"
            aria-label="Search" placeholder={en ? 'Search: hanuman chalisa, ekadashi, rahu kaal…' : 'खोजें: हनुमान चालीसा, एकादशी, राहु काल… (Roman में भी)'} />
          <button type="button" className="sx-x" onClick={onClose} aria-label="Close search">Esc</button>
        </div>
        <div className="sx-sbody" role="listbox">
          {!q.trim() && (
            <div className="sx-empty">
              {recent.length > 0 && <><p className="sx-h"><Bi hi="हाल की खोज" en="Recent" /></p><div className="sx-chips">{recent.map(r => <button type="button" key={r} onClick={() => setQ(r)}>{r}</button>)}</div></>}
              <p className="sx-h"><Bi hi="लोकप्रिय" en="Popular" /></p>
              <div className="sx-chips">{POPULAR.map(([hi, ro]) => <button type="button" key={ro} onClick={() => setQ(en ? ro : hi)}>{en ? ro : hi}</button>)}</div>
            </div>
          )}
          {q.trim() && failed && <p className="sx-note"><Bi hi="खोज अभी लोड नहीं हो सकी। पूरी खोज के लिए नीचे का बटन दबाएँ।" en="Quick search could not load. Use the button below for the full search." /></p>}
          {q.trim() && !failed && !prepared && <p className="sx-note"><Bi hi="लोड हो रहा है…" en="Loading…" /></p>}
          {q.trim() && prepared && results.length === 0 && (
            <div className="sx-note">
              <p><Bi hi="इस नाम से कुछ नहीं मिला। दूसरी वर्तनी या Roman में लिखकर देखें।" en="Nothing matched. Try another spelling, or Roman letters." /></p>
              <a href={authed ? '/ai-astrologer' : loginUrl('/ai-astrologer')} className="sx-ai">✨ <Bi hi="AI ज्योतिषी से पूछें" en="Ask the AI Astrologer" /></a>
            </div>
          )}
          {results.map((r, i) => (
            <button type="button" role="option" aria-selected={i === active} key={r.u + r.h} className={`sx-r${i === active ? ' on' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => go(r.u)}>
              <span className="sx-rt">{label(r.t)}</span>
              <b>{en ? r.e : r.h}</b>
              {(en ? r.s : (r.sh || r.s)) && <small>{en ? r.s : (r.sh || r.s)}</small>}
            </button>
          ))}
        </div>
        {q.trim() && <button type="button" className="sx-all" onClick={() => go(all)}><Bi hi="पूरे पाठ में खोजें:" en="Search the full text for" /> “{q.trim()}” →</button>}
      </div>
    </>
  );
}
