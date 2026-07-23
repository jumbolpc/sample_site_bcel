const { useState } = React;
const ic = n => `https://unpkg.com/lucide-static@latest/icons/${n}.svg`;
function TransferScreen({ onBack, onConfirm }) {
  const [amount, setAmount] = useState('500,000');
  return React.createElement('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)', fontFamily: 'var(--font-en)' } },
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, padding: '52px 18px 16px', background: '#fff', borderBottom: '1px solid var(--border-default)' } },
      React.createElement('img', { src: ic('arrow-left'), onClick: onBack, style: { width: 20, height: 20, cursor: 'pointer' } }),
      React.createElement('div', { style: { fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' } }, 'Transfer Money')
    ),
    React.createElement('div', { style: { padding: 20, display: 'flex', flexDirection: 'column', gap: 16, flex: 1 } },
      React.createElement('div', { style: { background: '#fff', borderRadius: 14, padding: 16, boxShadow: 'var(--shadow-sm)' } },
        React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'To'),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 } },
          React.createElement('div', { style: { width: 36, height: 36, borderRadius: '50%', background: 'var(--gold-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--gold-600)' } }, 'V'),
          React.createElement('div', {}, React.createElement('div', { style: { fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' } }, 'Vilayvanh S.'), React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'BCEL · 0100-9821-114')))
      ),
      React.createElement('div', { style: { background: '#fff', borderRadius: 14, padding: 16, boxShadow: 'var(--shadow-sm)' } },
        React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)' } }, 'Amount (LAK)'),
        React.createElement('input', { value: amount, onChange: e => setAmount(e.target.value), style: { border: 'none', fontSize: 28, fontWeight: 700, color: 'var(--brand-primary)', width: '100%', marginTop: 4, fontFamily: 'inherit' } })
      ),
      React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' } },
        React.createElement('input', { type: 'checkbox', defaultChecked: true }), 'Save as favorite recipient'
      )
    ),
    React.createElement('div', { style: { padding: 20 } },
      React.createElement('button', { onClick: onConfirm, style: { width: '100%', background: 'var(--brand-accent)', color: '#fff', border: 'none', borderRadius: 10, padding: 14, fontWeight: 700, fontSize: 16, fontFamily: 'inherit', cursor: 'pointer' } }, 'Review Transfer')
    )
  );
}

window.TransferScreen = TransferScreen;
