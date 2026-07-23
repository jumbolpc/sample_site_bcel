
const ic = n => `https://unpkg.com/lucide-static@latest/icons/${n}.svg`;
function AccountScreen({ onBack }) {
  const rows = [['user', 'Personal Information'], ['shield', 'Security & PIN'], ['bell', 'Notifications'], ['globe', 'Language / ພາສາ'], ['circle-help', 'Help & Support'], ['log-out', 'Log Out']];
  return React.createElement('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)', fontFamily: 'var(--font-en)' } },
    React.createElement('div', { style: { background: 'var(--brand-primary)', color: '#fff', padding: '52px 20px 28px', display: 'flex', alignItems: 'center', gap: 12 } },
      React.createElement('img', { src: ic('arrow-left'), onClick: onBack, style: { width: 20, height: 20, filter: 'invert(1)', cursor: 'pointer' } }),
      React.createElement('div', { style: { width: 44, height: 44, borderRadius: '50%', background: 'var(--gold-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--navy-800)' } }, 'S'),
      React.createElement('div', {}, React.createElement('div', { style: { fontWeight: 700 } }, 'Somchai Vongsa'), React.createElement('div', { style: { fontSize: 12, color: 'var(--red-100)' } }, 'somchai.v@example.com'))
    ),
    React.createElement('div', { style: { padding: '14px 16px', flex: 1 } },
      rows.map(([icon, label], i) => React.createElement('div', { key: i, style: { display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 12, padding: '13px 14px', marginBottom: 8, boxShadow: 'var(--shadow-sm)', cursor: 'pointer' } },
        React.createElement('img', { src: ic(icon), style: { width: 18, height: 18, color: 'var(--brand-primary)' } }),
        React.createElement('div', { style: { flex: 1, fontSize: 14, color: label === 'Log Out' ? 'var(--error-600)' : 'var(--text-primary)' } }, label),
        label !== 'Log Out' && React.createElement('img', { src: ic('chevron-right'), style: { width: 16, height: 16, opacity: 0.4 } })
      ))
    )
  );
}

window.AccountScreen = AccountScreen;
