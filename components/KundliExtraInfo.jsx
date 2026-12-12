'use client';
// components/KundliExtraInfo.jsx — "Additional info" on a kundli card: marital status and children, one tap each (v20.4; was on the old profile page).
// The AI chat uses these two answers when it talks about marriage and children. Saved with PATCH /api/kundli/life-details.
import { useState } from 'react';
import LifeChips from '@/components/LifeChips';
import { labelFor, MARITAL_OPTIONS, CHILDREN_OPTIONS } from '@/lib/life-details';
import { t } from '@/lib/i18n';

export default function KundliExtraInfo({ k, lang, onChange }) {
  const [open, setOpen] = useState(false);
  const hasInfo = !!(k.marital_status || k.children_status);
  const link = { background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', fontSize: '12px', color: 'var(--color-text-info)', textDecoration: 'underline' };

  async function save(body, patch) {
    onChange(patch);                       // show it at once
    try { await fetch('/api/kundli/life-details', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kundli_id: k.id, ...body }) }); } catch { /* the screen already shows it; a later visit re-reads the saved value */ }
  }

  return (
    <div style={{ marginTop: '4px' }}>
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} style={link}>{t('additionalInfo', lang)} {open ? '▴' : '▾'}</button>
      {open && (
        <div style={{ marginTop: '6px', paddingTop: '8px', borderTop: '0.5px solid var(--color-border-tertiary)' }}>
          <p style={{ margin: '0 0 8px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            {hasInfo
              ? <>{k.marital_status && <span>{labelFor(MARITAL_OPTIONS, k.marital_status, lang)}</span>}{k.marital_status && k.children_status && <span> · </span>}{k.children_status && <span>{t('childrenPrefix', lang)}{labelFor(CHILDREN_OPTIONS, k.children_status, lang)}</span>}</>
              : <span style={{ color: 'var(--color-text-tertiary)' }}>{t('infoNotAdded', lang)}</span>}
          </p>
          <p style={{ margin: '0 0 6px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{t('maritalLabel', lang)}</p>
          <LifeChips field="marital" value={k.marital_status} lang={lang} compact onPick={(v) => save({ marital_status: v }, { marital_status: v })} />
          <p style={{ margin: '10px 0 6px', fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{t('childrenLabel', lang)}</p>
          <LifeChips field="children" value={k.children_status} lang={lang} compact onPick={(v) => save({ children_status: v }, { children_status: v })} />
          {hasInfo && <button type="button" onClick={() => save({ clear: ['marital', 'children'] }, { marital_status: null, children_status: null })} style={{ ...link, marginTop: '8px', color: 'var(--color-text-tertiary)' }}>{t('removeDetails', lang)}</button>}
        </div>
      )}
    </div>
  );
}
