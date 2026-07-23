import React from 'react';
const VARIANTS = {
  primary: { background: 'var(--brand-primary)', color: 'var(--text-on-brand)', border: '1px solid transparent' },
  accent: { background: 'var(--brand-accent)', color: 'var(--text-on-brand)', border: '1px solid transparent' },
  secondary: { background: 'transparent', color: 'var(--brand-primary)', border: '1px solid var(--border-strong)' },
  ghost: { background: 'transparent', color: 'var(--brand-primary)', border: '1px solid transparent' },
};
const SIZES = {
  sm: { padding: '6px 12px', fontSize: 'var(--text-body-sm)' },
  md: { padding: '10px 18px', fontSize: 'var(--text-body)' },
  lg: { padding: '13px 24px', fontSize: 'var(--text-body-lg)' },
};
export function Button({ variant = 'primary', size = 'md', disabled = false, children, onClick }) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  return React.createElement('button', {
    onClick: disabled ? undefined : onClick,
    disabled,
    style: {
      fontFamily: 'var(--font-en)', fontWeight: 700, borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer', transition: 'background .15s ease, opacity .15s ease',
      opacity: disabled ? 0.5 : 1, display: 'inline-flex', alignItems: 'center', gap: 8,
      ...v, ...s,
    },
    onMouseEnter: e => { if (!disabled) e.currentTarget.style.background = variant === 'secondary' || variant === 'ghost' ? 'var(--navy-50)' : variant === 'accent' ? 'var(--brand-accent-hover)' : 'var(--brand-primary-hover)'; },
    onMouseLeave: e => { if (!disabled) e.currentTarget.style.background = v.background; },
  }, children);
}
