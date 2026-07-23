
const ic = n => `https://unpkg.com/lucide-static@latest/icons/${n}.svg`;
function HomeScreen({ onNav }) {
  const actions = [['arrow-up-right', 'Transfer', 'transfer'], ['qr-code', 'Scan Pay', null], ['receipt', 'Bills', null], ['smartphone', 'Top Up', null]];
  return React.createElement('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)', fontFamily: 'var(--font-en)' } },
    React.createElement('div', { style: { background: 'var(--brand-primary)', color: '#fff', padding: '52px 20px 44px', borderRadius: '0 0 24px 24px' } },
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        React.createElement('div', {},
          React.createElement('div', { style: { fontSize: 13, color: 'var(--red-100)' } }, 'Good afternoon,'),
          React.createElement('div', { style: { fontSize: 18, fontWeight: 700 } }, 'Somchai V.')
        ),
        React.createElement('img', { src: ic('bell'), style: { width: 22, height: 22, filter: 'invert(1)' } })
      ),
      React.createElement('div', { style: { marginTop: 22 } },
        React.createElement('div', { style: { fontSize: 12, color: 'var(--red-100)' } }, 'Savings · 0100-4471-002'),
        React.createElement('div', { style: { fontSize: 30, fontWeight: 700, marginTop: 4 } }, '2,450,000 ', React.createElement('span', { style: { fontSize: 15, fontWeight: 400 } }, 'LAK'))
      )
    ),
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', padding: '18px 24px 6px' } },
      actions.map(([icon, label, target], i) => React.createElement('div', { key: i, onClick: () => target && onNav(target), style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' } },
        React.createElement('div', { style: { width: 48, height: 48, borderRadius: '50%', background: '#fff', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
          React.createElement('img', { src: ic(icon), style: { width: 20, height: 20 } })),
        React.createElement('span', { style: { fontSize: 11, color: 'var(--text-secondary)' } }, label)
      ))
    ),
    React.createElement('div', { style: { padding: '10px 20px', flex: 1, overflow: 'auto' } },
      React.createElement('div', { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', margin: '10px 0' } }, 'Recent Transactions'),
      [['Transfer to Vilayvanh S.', '-150,000 LAK', 'arrow-up-right'], ['Salary Deposit', '+4,200,000 LAK', 'arrow-down-left'], ['EDL Bill Payment', '-320,000 LAK', 'zap']].map(([t, a, icon], i) =>
        React.createElement('div', { key: i, style: { display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 12, padding: '10px 12px', marginBottom: 8, boxShadow: 'var(--shadow-sm)' } },
          React.createElement('div', { style: { width: 34, height: 34, borderRadius: '50%', background: 'var(--red-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' } }, React.createElement('img', { src: ic(icon), style: { width: 16, height: 16 } })),
          React.createElement('div', { style: { flex: 1, fontSize: 13, color: 'var(--text-primary)' } }, t),
          React.createElement('div', { style: { fontSize: 13, fontWeight: 700, color: a[0] === '+' ? 'var(--success-600)' : 'var(--text-primary)' } }, a)
        ))
    ),
    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-around', padding: '10px 0', borderTop: '1px solid var(--border-default)', background: '#fff' } },
      [['home', 'Home'], ['credit-card', 'Cards'], ['pie-chart', 'Insights'], ['user', 'Profile']].map(([icon, label], i) => React.createElement('div', { key: i, style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, color: i === 0 ? 'var(--brand-primary)' : 'var(--text-muted)' } },
        React.createElement('img', { src: ic(icon), style: { width: 20, height: 20 } }), React.createElement('span', { style: { fontSize: 10 } }, label)))
    )
  );
}

window.HomeScreen = HomeScreen;
