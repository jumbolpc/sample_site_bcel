import React from 'react';
const TONES = {
  success: { background: 'var(--success-100)', color: 'var(--success-600)' },
  warning: { background: 'var(--warning-100)', color: 'var(--warning-600)' },
  error: { background: 'var(--error-100)', color: 'var(--error-600)' },
  info: { background: 'var(--info-100)', color: 'var(--info-600)' },
  neutral: { background: 'var(--gray-100)', color: 'var(--gray-700)' },
};
export function Badge({ tone = 'neutral', children }) {
  const t = TONES[tone] || TONES.neutral;
  return React.createElement('span', {
    style: { ...t, fontFamily: 'var(--font-en)', fontSize: 'var(--text-caption)', fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-pill)', display: 'inline-block' },
  }, children);
}
