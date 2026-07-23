import React, { useState } from 'react';
export function Tooltip({ label, children }) {
  const [show, setShow] = useState(false);
  return React.createElement('span', { style: { position: 'relative', display: 'inline-block' }, onMouseEnter: () => setShow(true), onMouseLeave: () => setShow(false) },
    children,
    show && React.createElement('span', {
      style: { position: 'absolute', bottom: '125%', left: '50%', transform: 'translateX(-50%)', background: 'var(--gray-900)', color: '#fff', fontSize: 'var(--text-caption)', fontFamily: 'var(--font-en)', padding: '5px 10px', borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap', boxShadow: 'var(--shadow-md)', zIndex: 10 },
    }, label)
  );
}
