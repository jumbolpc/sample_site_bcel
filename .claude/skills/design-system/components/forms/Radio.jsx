import React from 'react';
export function Radio({ label, checked, onChange }) {
  return React.createElement('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-en)', cursor: 'pointer' } },
    React.createElement('span', {
      onClick: () => onChange && onChange(),
      style: {
        width: 20, height: 20, borderRadius: '50%', border: `1.5px solid ${checked ? 'var(--brand-primary)' : 'var(--border-strong)'}`,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      },
    }, checked && React.createElement('span', { style: { width: 10, height: 10, borderRadius: '50%', background: 'var(--brand-primary)' } })),
    label && React.createElement('span', { style: { fontSize: 'var(--text-body)', color: 'var(--text-primary)' } }, label)
  );
}
