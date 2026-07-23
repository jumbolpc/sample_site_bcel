import React from 'react';
export function Switch({ checked, onChange, label }) {
  return React.createElement('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-en)', cursor: 'pointer' } },
    React.createElement('span', {
      onClick: () => onChange && onChange(!checked),
      style: {
        width: 40, height: 24, borderRadius: 'var(--radius-pill)', background: checked ? 'var(--brand-primary)' : 'var(--gray-300)',
        position: 'relative', transition: 'background .15s ease', flexShrink: 0,
      },
    }, React.createElement('span', { style: { position: 'absolute', top: 3, left: checked ? 19 : 3, width: 18, height: 18, borderRadius: '50%', background: '#fff', transition: 'left .15s ease', boxShadow: 'var(--shadow-sm)' } })),
    label && React.createElement('span', { style: { fontSize: 'var(--text-body)', color: 'var(--text-primary)' } }, label)
  );
}
