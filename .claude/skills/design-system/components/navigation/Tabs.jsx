import React from 'react';
export function Tabs({ tabs = [], active, onChange }) {
  return React.createElement('div', { style: { display: 'flex', gap: 20, borderBottom: '1px solid var(--border-default)', fontFamily: 'var(--font-en)' } },
    tabs.map((t, i) => React.createElement('button', {
      key: i, onClick: () => onChange && onChange(t),
      style: {
        background: 'none', border: 'none', cursor: 'pointer', padding: '10px 2px', fontSize: 'var(--text-body)',
        fontWeight: t === active ? 700 : 400, color: t === active ? 'var(--brand-primary)' : 'var(--text-secondary)',
        borderBottom: t === active ? '2px solid var(--brand-accent)' : '2px solid transparent', marginBottom: -1,
      },
    }, t))
  );
}
