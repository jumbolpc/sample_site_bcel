import React from 'react';
export function Card({ children, padding = 'var(--space-6)' }) {
  return React.createElement('div', {
    style: { background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-default)', padding, fontFamily: 'var(--font-en)' },
  }, children);
}
