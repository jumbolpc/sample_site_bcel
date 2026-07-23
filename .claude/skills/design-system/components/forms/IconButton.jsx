import React from 'react';
export function IconButton({ icon, label, variant = 'ghost', onClick }) {
  const solid = variant === 'solid';
  return React.createElement('button', {
    onClick, 'aria-label': label, title: label,
    style: {
      width: 40, height: 40, borderRadius: 'var(--radius-circle)', display: 'inline-flex',
      alignItems: 'center', justifyContent: 'center', border: solid ? 'none' : '1px solid var(--border-default)',
      background: solid ? 'var(--brand-primary)' : 'var(--surface-card)', cursor: 'pointer', transition: 'background .15s ease',
    },
    onMouseEnter: e => e.currentTarget.style.background = solid ? 'var(--brand-primary-hover)' : 'var(--surface-sunken)',
    onMouseLeave: e => e.currentTarget.style.background = solid ? 'var(--brand-primary)' : 'var(--surface-card)',
  }, React.createElement('img', { src: `https://unpkg.com/lucide-static@latest/icons/${icon}.svg`, style: { width: 20, height: 20, filter: solid ? 'invert(1)' : 'none' } }));
}
