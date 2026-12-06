'use client';
// components/MilanChat.jsx — "chat about this match" box, shown inside the Kundli Milan result.
// Talks to /api/milan/chat, which loads both saved kundlis itself (ownership-checked) and answers about the PAIR.
// v19.13: the conversation is SAVED for this pair of kundlis (loaded when the box opens, cleared with "नई बातचीत"); if the server cannot save it
// (tables not created yet) the box says so. Each sent message uses one of the day's free chats, the same allowance as the main chat. Re-mounted (key) by the page whenever the chosen pair changes.
import { useState, useRef, useEffect } from 'react';

const box = { background: 'var(--color-background-secondary)', borderRadius: 'var(--border-radius-md)', padding: '12px 14px' };

const T = {
  hi: {
    title: 'इस मिलान पर चैट करें',
    sub: (a, b) => `${a} और ${b} की कुंडलियों और ऊपर के मिलान के आधार पर पूछिए।`,
    placeholder: 'अपना सवाल लिखें…',
    send: 'भेजें', busy: 'सोच रहा हूँ…',
    note: 'हर सवाल आज की free chats में से 1 लेता है।',
    saved: 'यह बातचीत इस जोड़ी के लिए सेव रहती है।', unsaved: 'यह बातचीत सेव नहीं हो रही।',
    fresh: 'नई बातचीत', sure: 'पूरी बातचीत मिट जाएगी — पक्का?', yes: 'हाँ, साफ़ करें', no: 'रहने दें', clearErr: 'बातचीत साफ़ नहीं हो पाई, दोबारा कोशिश करें।', loadingOld: 'पुरानी बातचीत खुल रही है…',
    left: (n) => `आज की बची free chats: ${n}`,
    chips: ['दोनों का गुण मिलान कैसा है?', 'मंगल दोष का यहाँ क्या असर है?', 'नाड़ी / भकूट दोष का क्या मतलब है?', 'विवाह के लिए अभी का समय कैसा है?', 'आपसी तालमेल कैसा रहेगा?'],
    netErr: 'सर्वर से संपर्क नहीं हो पाया। कृपया दोबारा कोशिश करें।',
    login: 'सत्र समाप्त हो गया — कृपया फिर से लॉगिन करें।',
  },
  en: {
    title: 'Chat about this match',
    sub: (a, b) => `Ask about ${a} and ${b} — answers use both charts and the match above.`,
    placeholder: 'Type your question…',
    send: 'Send', busy: 'Thinking…',
    note: 'Each question uses 1 of today’s free chats.',
    saved: 'This conversation stays saved for this pair of kundlis.', unsaved: 'This conversation is not being saved.',
    fresh: 'New conversation', sure: 'The whole conversation will be deleted — sure?', yes: 'Yes, clear it', no: 'Keep it', clearErr: 'Could not clear the conversation, please try again.', loadingOld: 'Opening the earlier conversation…',
    left: (n) => `Free chats left today: ${n}`,
    chips: ['How is the overall match?', 'What does the Manglik status mean here?', 'What do Nadi / Bhakoot doshas mean?', 'How is the present time for marriage?', 'How will the mutual understanding be?'],
    netErr: 'Could not reach the server. Please try again.',
    login: 'Session expired — please log in again.',
  },
};

export default function MilanChat({ kundliId1, kundliId2, nameA, nameB, uiLang = 'hi' }) {
  const L = T[uiLang === 'en' ? 'en' : 'hi'];
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [left, setLeft] = useState(null);
  const [blocked, setBlocked] = useState(false);
  const [saved, setSaved] = useState(null);        // null = not known yet, true / false from the server
  const [loading, setLoading] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [msgs, busy]);
  const qs = `kundliId1=${encodeURIComponent(kundliId1)}&kundliId2=${encodeURIComponent(kundliId2)}`;
  useEffect(() => {
    let alive = true;
    fetch(`/api/milan/chat?${qs}`).then(r => r.json()).then(d => {
      if (!alive) return;
      if (Array.isArray(d.messages) && d.messages.length) setMsgs(d.messages);
      setSaved(d.saved === true);
    }).catch(() => { if (alive) setSaved(false); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [qs]);
  async function clearAll() {
    setErr('');
    try {
      const r = await fetch(`/api/milan/chat?${qs}`, { method: 'DELETE' }); const d = await r.json().catch(() => ({}));
      if (d.ok) { setMsgs([]); setConfirmClear(false); setBlocked(false); } else setErr(L.clearErr);
    } catch { setErr(L.clearErr); }
  }

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || busy || blocked) return;
    const next = [...msgs, { role: 'user', content: q }];
    setMsgs(next); setInput(''); setErr(''); setBusy(true);
    try {
      const res = await fetch('/api/milan/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kundliId1, kundliId2, uiLang, messages: next.slice(-8) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) setErr(L.login);
      else if (res.status === 429 || data.limitReached) { setErr(data.error || ''); setBlocked(true); }
      else if (!res.ok) setErr(data.error || L.netErr);
      else {
        setMsgs([...next, { role: 'assistant', content: data.content }]);
        if (typeof data.saved === 'boolean') setSaved(data.saved);
        if (typeof data.usage?.freeChatsLeft === 'number') setLeft(Math.max(0, data.usage.freeChatsLeft));
      }
    } catch { setErr(L.netErr); }
    setBusy(false);
  }

  return (
    <div style={box} data-testid="milan-chat">
      <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', margin: '0 0 2px' }}>💬 {L.title}</p>
      <p style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', margin: '0 0 10px', lineHeight: 1.5 }}>{L.sub(nameA, nameB)}</p>

      {loading && <p style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', margin: '0 0 8px' }}>{L.loadingOld}</p>}

      {!loading && msgs.length === 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
          {L.chips.map(c => (
            <button key={c} type="button" onClick={() => send(c)} disabled={busy || blocked}
              style={{ fontSize: '12px', padding: '6px 10px', borderRadius: '999px', border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-primary)', color: 'var(--color-text-primary)', cursor: 'pointer', textAlign: 'left' }}>{c}</button>
          ))}
        </div>
      )}

      {msgs.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '420px', overflowY: 'auto', marginBottom: '10px' }}>
          {msgs.map((m, i) => (
            <div key={i} style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '92%', whiteSpace: 'pre-wrap', fontSize: '13px', lineHeight: 1.65,
              padding: '8px 11px', borderRadius: '12px',
              background: m.role === 'user' ? 'var(--color-text-primary)' : 'var(--color-background-primary)',
              color: m.role === 'user' ? 'var(--color-background-primary)' : 'var(--color-text-primary)',
              border: m.role === 'user' ? 'none' : '0.5px solid var(--color-border-tertiary)',
            }}>{m.content}</div>
          ))}
          {busy && <div style={{ alignSelf: 'flex-start', fontSize: '12px', color: 'var(--color-text-tertiary)' }}>{L.busy}</div>}
          <div ref={endRef} />
        </div>
      )}

      {msgs.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', margin: '0 0 8px', fontSize: '12px' }}>
          {!confirmClear
            ? <button type="button" onClick={() => setConfirmClear(true)} style={{ fontSize: '12px', padding: '4px 10px', cursor: 'pointer' }}>{L.fresh}</button>
            : (<>
                <span style={{ color: 'var(--color-text-secondary)' }}>{L.sure}</span>
                <button type="button" onClick={clearAll} style={{ fontSize: '12px', padding: '4px 10px', cursor: 'pointer', fontWeight: 600 }}>{L.yes}</button>
                <button type="button" onClick={() => setConfirmClear(false)} style={{ fontSize: '12px', padding: '4px 10px', cursor: 'pointer' }}>{L.no}</button>
              </>)}
        </div>
      )}

      {err && <p style={{ fontSize: '12.5px', color: 'var(--color-text-danger)', margin: '0 0 8px', lineHeight: 1.5 }}>{err}</p>}

      <div style={{ display: 'flex', gap: '8px' }}>
        <input value={input} onChange={e => setInput(e.target.value)} maxLength={800} disabled={busy || blocked}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder={L.placeholder} style={{ flex: 1, minWidth: 0, fontSize: '14px' }} />
        <button type="button" onClick={() => send()} disabled={busy || blocked || !input.trim()}
          style={{ padding: '8px 14px', cursor: 'pointer', fontWeight: 600, whiteSpace: 'nowrap' }}>{busy ? '…' : L.send}</button>
      </div>
      <p style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', margin: '8px 0 0', lineHeight: 1.5 }}>
        {L.note} {saved === null ? '' : saved ? L.saved : L.unsaved}{left !== null && left < 50 ? ` · ${L.left(left)}` : ''}
      </p>
    </div>
  );
}
