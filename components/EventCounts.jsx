'use client';
import { useEffect, useState } from 'react';
export default function EventCounts() {
  const [d, setD] = useState(null);
  useEffect(() => { fetch('/api/admin/events').then(r => r.json()).then(setD).catch(() => setD({ error: 'load failed' })); }, []);
  if (!d) return null;
  if (d.error) return <p>Events: {d.error} (migration 032 चलाई?)</p>;
  return (<table style={{ width: '100%', fontSize: 13, marginBottom: 16, textAlign: 'left' }}><thead><tr><th>Event</th><th>7 days</th><th>30 days</th></tr></thead>
    <tbody>{d.rows.map(r => <tr key={r.name}><td>{r.name}</td><td>{r.d7}</td><td>{r.d30}</td></tr>)}</tbody></table>);
}
