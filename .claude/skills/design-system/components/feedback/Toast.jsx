import React from 'react';
const ICONS = { success: 'circle-check', error: 'circle-alert', info: 'info' };
export function Toast({ tone = 'info', message, onClose }) {
  return React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface-inverse)', color: '#fff', padding: '12px 16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', fontFamily: 'var(--font-en)', fontSize: 'var(--text-body-sm)', maxWidth: 340 },
  },
    React.createElement('img', { src: `https://unpkg.com/lucide-static@latest/icons/${ICONS[tone] || ICONS.info}.svg`, style: { width: 18, height: 18, filter: 'invert(1)' } }),
    React.createElement('span', { style: { flex: 1 } }, message),
    onClose && React.createElement('img', { src: 'https://unpkg.com/lucide-static@latest/icons/x.svg', onClick: onClose, style: { width: 14, height: 14, filter: 'invert(1)', cursor: 'pointer', opacity: 0.7 } })
  );
}
