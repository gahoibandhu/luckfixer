'use client';
// components/KathaReader.jsx — one katha, section by section, with a text-size control (v20.8). The words are shown exactly as supplied by the owner.
import { useState } from 'react';
import { useUiLang } from '@/lib/i18n';
import { parasOf } from '@/lib/vrat-kathas';

export default function KathaReader({ sections }) {
  const en = useUiLang() === 'en';
  const [size, setSize] = useState(18);
  const btn = { minHeight: '36px', minWidth: '44px', padding: '0 12px', cursor: 'pointer', borderRadius: '10px', border: '1px solid var(--color-border-secondary)', background: 'var(--color-background-primary)', color: 'var(--color-text-primary)', fontWeight: 700 };
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '13px', color: 'var(--color-text-tertiary)' }}>
        <span>{en ? 'Text size' : 'अक्षर का आकार'}</span>
        <button type="button" style={btn} onClick={() => setSize(s => Math.max(15, s - 2))} aria-label="A−, smaller text">A−</button>
        <button type="button" style={btn} onClick={() => setSize(s => Math.min(30, s + 2))} aria-label="A+, larger text">A+</button>
      </div>
      {sections.map((s, i) => (
        <section key={i} style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: '16px', padding: '16px 18px', marginBottom: '12px' }}>
          {s.h && <h2 style={{ fontSize: '16px', margin: '0 0 10px', color: 'var(--color-text-primary)' }}>{s.h}</h2>}
          {parasOf(s.text).map((p, j) => (
            <p key={j} style={{ margin: '0 0 12px', fontSize: size + 'px', lineHeight: 1.95, color: 'var(--color-text-primary)', whiteSpace: 'pre-line' }}>{p}</p>
          ))}
        </section>
      ))}
    </div>
  );
}
