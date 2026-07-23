const { useState } = React;
function LoginScreen({ onLogin }) {
  const [pin, setPin] = useState('');
  return React.createElement('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--brand-primary)', fontFamily: 'var(--font-en)', color: '#fff', padding: '48px 28px 32px' } },
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 24 } },
      React.createElement('img', { src: '../../assets/logo.png', style: { width: 72, height: 72, borderRadius: '50%', background: '#fff', padding: 4 } }),
      React.createElement('div', { style: { marginTop: 14, fontWeight: 700, fontSize: 20, letterSpacing: 0.5 } }, 'BCEL One'),
      React.createElement('div', { style: { fontSize: 13, color: 'var(--red-100)', marginTop: 4 } }, 'ທະນາຄານການຄ້າຕ່າງປະເທດລາວ')
    ),
    React.createElement('div', { style: { marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 14 } },
      React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
        React.createElement('span', { style: { fontSize: 13, color: 'var(--red-100)' } }, 'Username'),
        React.createElement('input', { placeholder: 'somchai.v', style: { padding: '12px 14px', borderRadius: 10, border: 'none', fontSize: 15, fontFamily: 'inherit' } })
      ),
      React.createElement('label', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
        React.createElement('span', { style: { fontSize: 13, color: 'var(--red-100)' } }, 'PIN'),
        React.createElement('input', { type: 'password', value: pin, onChange: e => setPin(e.target.value), placeholder: '••••', style: { padding: '12px 14px', borderRadius: 10, border: 'none', fontSize: 15, fontFamily: 'inherit' } })
      ),
      React.createElement('button', {
        onClick: onLogin,
        style: { marginTop: 6, background: 'var(--brand-accent)', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontWeight: 700, fontSize: 16, fontFamily: 'inherit', cursor: 'pointer' },
      }, 'Log In'),
      React.createElement('div', { style: { textAlign: 'center', fontSize: 13, color: 'var(--red-100)', marginTop: 4 } }, 'Forgot PIN? Contact your branch.')
    )
  );
}

window.LoginScreen = LoginScreen;
