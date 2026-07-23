import React from 'react';
export function Select({ label, options = [], value, onChange }) {
  return React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-en)', width: '100%' } },
    label && React.createElement('span', { style: { fontSize: 'var(--text-body-sm)', fontWeight: 700, color: 'var(--text-primary)' } }, label),
    React.createElement('div', { style: { position: 'relative' } },
      React.createElement('select', {
        value, onChange,
        style: {
          width: '100%', appearance: 'none', fontFamily: 'inherit', fontSize: 'var(--text-body)', padding: '10px 36px 10px 14px',
          borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-card)', color: 'var(--text-primary)',
        },
      }, options.map((o, i) => React.createElement('option', { key: i, value: o }, o))),
      React.createElement('img', { src: 'https://unpkg.com/lucide-static@latest/icons/chevron-down.svg', style: { position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, pointerEvents: 'none' } })
    )
  );
}
