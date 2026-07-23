import React from 'react';
export function Checkbox({ label, checked, onChange }) {
  return React.createElement('label', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-en)', cursor: 'pointer' } },
    React.createElement('span', {
      onClick: () => onChange && onChange(!checked),
      style: {
        width: 20, height: 20, borderRadius: 'var(--radius-sm)', border: `1.5px solid ${checked ? 'var(--brand-primary)' : 'var(--border-strong)'}`,
        background: checked ? 'var(--brand-primary)' : 'var(--surface-card)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'background .12s ease',
      },
    }, checked && React.createElement('img', { src: 'https://unpkg.com/lucide-static@latest/icons/check.svg', style: { width: 13, height: 13, filter: 'invert(1)' } })),
    label && React.createElement('span', { style: { fontSize: 'var(--text-body)', color: 'var(--text-primary)' } }, label)
  );
}
