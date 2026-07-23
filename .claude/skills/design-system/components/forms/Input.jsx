import React, { useState } from 'react';
export function Input({ label, placeholder, type = 'text', helper, error, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'var(--font-en)', width: '100%' } },
    label && React.createElement('span', { style: { fontSize: 'var(--text-body-sm)', fontWeight: 700, color: 'var(--text-primary)' } }, label),
    React.createElement('input', {
      type, placeholder, value, onChange, onFocus: () => setFocused(true), onBlur: () => setFocused(false),
      style: {
        fontFamily: 'inherit', fontSize: 'var(--text-body)', padding: '10px 14px', borderRadius: 'var(--radius-md)',
        border: `1px solid ${error ? 'var(--error-600)' : focused ? 'var(--border-focus)' : 'var(--border-default)'}`,
        outline: 'none', boxShadow: focused ? 'var(--shadow-focus)' : 'none', color: 'var(--text-primary)', background: 'var(--surface-card)',
      },
    }),
    (helper || error) && React.createElement('span', { style: { fontSize: 'var(--text-caption)', color: error ? 'var(--error-600)' : 'var(--text-muted)' } }, error || helper)
  );
}
