import React from 'react';
export function Dialog({ open, title, children, onClose }) {
  if (!open) return null;
  return React.createElement('div', {
    style: { position: 'fixed', inset: 0, background: 'rgba(19,16,71,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
    onClick: onClose,
  }, React.createElement('div', {
    onClick: e => e.stopPropagation(),
    style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', padding: 24, minWidth: 320, maxWidth: '90%', fontFamily: 'var(--font-en)' },
  },
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 } },
      React.createElement('h3', { style: { margin: 0, fontSize: 'var(--text-h3)', color: 'var(--text-primary)' } }, title),
      React.createElement('img', { src: 'https://unpkg.com/lucide-static@latest/icons/x.svg', onClick: onClose, style: { width: 18, height: 18, cursor: 'pointer' } })
    ),
    children
  ));
}
