import React from 'react';
export function Tag({ children, onRemove }) {
  return React.createElement('span', {
    style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-en)', fontSize: 'var(--text-body-sm)', background: 'var(--navy-50)', color: 'var(--brand-primary)', padding: '4px 8px 4px 12px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--navy-100)' },
  }, children, onRemove && React.createElement('img', {
    src: 'https://unpkg.com/lucide-static@latest/icons/x.svg', onClick: onRemove,
    style: { width: 12, height: 12, cursor: 'pointer' },
  }));
}
