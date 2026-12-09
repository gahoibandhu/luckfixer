'use client';
// components/ShareBar.jsx — "share this page" row for aartis, chalisas, mantras and stotras (v19.13).
// WhatsApp / Telegram / Facebook / X open the app's own share screen (no third-party scripts, nothing is loaded from those sites);
// "Share…" opens the phone's own share sheet; "Copy text" / "Copy link" use the clipboard.
// The link is the address of the page being read (window.location.origin + path), like the cards in the search page.
import { useEffect, useState } from 'react';
import { useUiLang } from '@/lib/i18n';
import { BRAND } from '@/lib/brand';

const MAX_WA = 900;   // wa.me links have a length limit: long texts go as title + opening + link; "Share…" and "Copy text" carry the full text

export default function ShareBar({ title, path, text = '' }) {
  const en = useUiLang() === 'en';
  const [canShare, setCanShare] = useState(false);
  const [msg, setMsg] = useState('');
  useEffect(() => { setCanShare(typeof navigator !== 'undefined' && !!navigator.share); }, []);
  const url = () => `${window.location.origin}${path}`;
  const footer = () => `\n\n— ${BRAND.name}\n${url()}`;
  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 1800); };
  const open = (href) => window.open(href, '_blank', 'noopener,noreferrer');

  const whatsApp = () => {
    const body = text.length > MAX_WA ? `${text.slice(0, MAX_WA).replace(/\s+\S*$/, '')} …\n\n${en ? 'Read the full text:' : 'पूरा पाठ यहाँ पढ़ें:'}` : text;
    open(`https://wa.me/?text=${encodeURIComponent(`*${title}*\n\n${body}${footer()}`)}`);
  };
  const telegram = () => open(`https://t.me/share/url?url=${encodeURIComponent(url())}&text=${encodeURIComponent(title)}`);
  const facebook = () => open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`);
  const xTwitter = () => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url())}`);
  const native = async () => { try { await navigator.share({ title, text: `*${title}*\n\n${text}`, url: url() }); } catch { /* the user closed the sheet */ } };
  const copy = async (what) => {
    const val = what === 'link' ? url() : `${title}\n\n${text}${footer()}`;
    try { await navigator.clipboard.writeText(val); }
    catch { const ta = document.createElement('textarea'); ta.value = val; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch { /* ignore */ } ta.remove(); }
    flash(en ? 'Copied' : 'कॉपी हो गया');
  };

  const btn = { minHeight: '40px', padding: '0 13px', borderRadius: '10px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, border: '1px solid var(--color-border-secondary)', background: 'var(--color-background-primary)', color: 'var(--color-text-primary)' };
  return (
    <section data-testid="share-bar" aria-label={en ? 'Share' : 'शेयर करें'} style={{ marginTop: '14px', padding: '12px 14px', borderRadius: '14px', border: '1px solid var(--color-border-tertiary)', background: 'var(--color-background-primary)' }}>
      <b style={{ fontSize: '14px' }}>{en ? 'Share this' : 'इसे शेयर करें'}</b>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px', alignItems: 'center' }}>
        <button type="button" onClick={whatsApp} style={{ ...btn, color: '#128c4a', borderColor: '#128c4a' }}>↗ WhatsApp</button>
        <button type="button" onClick={telegram} style={{ ...btn, color: '#1d7fb8', borderColor: '#1d7fb8' }}>↗ Telegram</button>
        <button type="button" onClick={facebook} style={{ ...btn, color: '#1b5fcb', borderColor: '#1b5fcb' }}>↗ Facebook</button>
        <button type="button" onClick={xTwitter} style={btn}>↗ X</button>
        {canShare && <button type="button" onClick={native} style={btn}>{en ? 'Share…' : 'शेयर…'}</button>}
        <button type="button" onClick={() => copy('text')} style={btn}>{en ? 'Copy text' : 'टेक्स्ट कॉपी'}</button>
        <button type="button" onClick={() => copy('link')} style={btn}>🔗 {en ? 'Copy link' : 'लिंक'}</button>
        <span aria-live="polite" style={{ fontSize: '12px', color: 'var(--color-text-success)' }}>{msg}</span>
      </div>
    </section>
  );
}
