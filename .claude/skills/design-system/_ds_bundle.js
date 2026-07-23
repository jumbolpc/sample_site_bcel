/* @ds-bundle: {"format":4,"namespace":"BCELDesignSystem_2a5927","components":[{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"IconButton","sourcePath":"components/forms/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"}],"sourceHashes":{"components/data/Card.jsx":"60d1c7fa985b","components/feedback/Badge.jsx":"9bd940bf913c","components/feedback/Tag.jsx":"a15d5fcb3e29","components/feedback/Toast.jsx":"61e84fdee3c8","components/feedback/Tooltip.jsx":"614d36eac367","components/forms/Button.jsx":"315ea2d05333","components/forms/Checkbox.jsx":"24c8f6146510","components/forms/IconButton.jsx":"2a2628615ad8","components/forms/Input.jsx":"6d1b62ea4bef","components/forms/Radio.jsx":"caa155f53f32","components/forms/Select.jsx":"7e95bce33e15","components/forms/Switch.jsx":"4f7aa1a4fa37","components/navigation/Tabs.jsx":"1e67c461705d","components/overlay/Dialog.jsx":"e4f76174dbf6","ui_kits/mobile-banking/AccountScreen.jsx":"cd111a8698a6","ui_kits/mobile-banking/HomeScreen.jsx":"e890229c3662","ui_kits/mobile-banking/LoginScreen.jsx":"518c4b71b5e9","ui_kits/mobile-banking/TransferScreen.jsx":"f29ef00a4cbe","ui_kits/mobile-banking/ios-frame.jsx":"24642b887be3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BCELDesignSystem_2a5927 = window.BCELDesignSystem_2a5927 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data/Card.jsx
try { (() => {
function Card({
  children,
  padding = 'var(--space-6)'
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-default)',
      padding,
      fontFamily: 'var(--font-en)'
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
const TONES = {
  success: {
    background: 'var(--success-100)',
    color: 'var(--success-600)'
  },
  warning: {
    background: 'var(--warning-100)',
    color: 'var(--warning-600)'
  },
  error: {
    background: 'var(--error-100)',
    color: 'var(--error-600)'
  },
  info: {
    background: 'var(--info-100)',
    color: 'var(--info-600)'
  },
  neutral: {
    background: 'var(--gray-100)',
    color: 'var(--gray-700)'
  }
};
function Badge({
  tone = 'neutral',
  children
}) {
  const t = TONES[tone] || TONES.neutral;
  return React.createElement('span', {
    style: {
      ...t,
      fontFamily: 'var(--font-en)',
      fontSize: 'var(--text-caption)',
      fontWeight: 700,
      padding: '3px 10px',
      borderRadius: 'var(--radius-pill)',
      display: 'inline-block'
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove
}) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-en)',
      fontSize: 'var(--text-body-sm)',
      background: 'var(--navy-50)',
      color: 'var(--brand-primary)',
      padding: '4px 8px 4px 12px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--navy-100)'
    }
  }, children, onRemove && React.createElement('img', {
    src: 'https://unpkg.com/lucide-static@latest/icons/x.svg',
    onClick: onRemove,
    style: {
      width: 12,
      height: 12,
      cursor: 'pointer'
    }
  }));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const ICONS = {
  success: 'circle-check',
  error: 'circle-alert',
  info: 'info'
};
function Toast({
  tone = 'info',
  message,
  onClose
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: 'var(--surface-inverse)',
      color: '#fff',
      padding: '12px 16px',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-en)',
      fontSize: 'var(--text-body-sm)',
      maxWidth: 340
    }
  }, React.createElement('img', {
    src: `https://unpkg.com/lucide-static@latest/icons/${ICONS[tone] || ICONS.info}.svg`,
    style: {
      width: 18,
      height: 18,
      filter: 'invert(1)'
    }
  }), React.createElement('span', {
    style: {
      flex: 1
    }
  }, message), onClose && React.createElement('img', {
    src: 'https://unpkg.com/lucide-static@latest/icons/x.svg',
    onClick: onClose,
    style: {
      width: 14,
      height: 14,
      filter: 'invert(1)',
      cursor: 'pointer',
      opacity: 0.7
    }
  }));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const {
  useState
} = React;
function Tooltip({
  label,
  children
}) {
  const [show, setShow] = useState(false);
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-block'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && React.createElement('span', {
    style: {
      position: 'absolute',
      bottom: '125%',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--gray-900)',
      color: '#fff',
      fontSize: 'var(--text-caption)',
      fontFamily: 'var(--font-en)',
      padding: '5px 10px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-md)',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
const VARIANTS = {
  primary: {
    background: 'var(--brand-primary)',
    color: 'var(--text-on-brand)',
    border: '1px solid transparent'
  },
  accent: {
    background: 'var(--brand-accent)',
    color: 'var(--text-on-brand)',
    border: '1px solid transparent'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--brand-primary)',
    border: '1px solid var(--border-strong)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--brand-primary)',
    border: '1px solid transparent'
  }
};
const SIZES = {
  sm: {
    padding: '6px 12px',
    fontSize: 'var(--text-body-sm)'
  },
  md: {
    padding: '10px 18px',
    fontSize: 'var(--text-body)'
  },
  lg: {
    padding: '13px 24px',
    fontSize: 'var(--text-body-lg)'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  return React.createElement('button', {
    onClick: disabled ? undefined : onClick,
    disabled,
    style: {
      fontFamily: 'var(--font-en)',
      fontWeight: 700,
      borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background .15s ease, opacity .15s ease',
      opacity: disabled ? 0.5 : 1,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      ...v,
      ...s
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.background = variant === 'secondary' || variant === 'ghost' ? 'var(--navy-50)' : variant === 'accent' ? 'var(--brand-accent-hover)' : 'var(--brand-primary-hover)';
    },
    onMouseLeave: e => {
      if (!disabled) e.currentTarget.style.background = v.background;
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-en)',
      cursor: 'pointer'
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-sm)',
      border: `1.5px solid ${checked ? 'var(--brand-primary)' : 'var(--border-strong)'}`,
      background: checked ? 'var(--brand-primary)' : 'var(--surface-card)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .12s ease'
    }
  }, checked && React.createElement('img', {
    src: 'https://unpkg.com/lucide-static@latest/icons/check.svg',
    style: {
      width: 13,
      height: 13,
      filter: 'invert(1)'
    }
  })), label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-body)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  label,
  variant = 'ghost',
  onClick
}) {
  const solid = variant === 'solid';
  return React.createElement('button', {
    onClick,
    'aria-label': label,
    title: label,
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-circle)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: solid ? 'none' : '1px solid var(--border-default)',
      background: solid ? 'var(--brand-primary)' : 'var(--surface-card)',
      cursor: 'pointer',
      transition: 'background .15s ease'
    },
    onMouseEnter: e => e.currentTarget.style.background = solid ? 'var(--brand-primary-hover)' : 'var(--surface-sunken)',
    onMouseLeave: e => e.currentTarget.style.background = solid ? 'var(--brand-primary)' : 'var(--surface-card)'
  }, React.createElement('img', {
    src: `https://unpkg.com/lucide-static@latest/icons/${icon}.svg`,
    style: {
      width: 20,
      height: 20,
      filter: solid ? 'invert(1)' : 'none'
    }
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const {
  useState
} = React;
function Input({
  label,
  placeholder,
  type = 'text',
  helper,
  error,
  value,
  onChange
}) {
  const [focused, setFocused] = useState(false);
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-en)',
      width: '100%'
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-body-sm)',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, label), React.createElement('input', {
    type,
    placeholder,
    value,
    onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      fontFamily: 'inherit',
      fontSize: 'var(--text-body)',
      padding: '10px 14px',
      borderRadius: 'var(--radius-md)',
      border: `1px solid ${error ? 'var(--error-600)' : focused ? 'var(--border-focus)' : 'var(--border-default)'}`,
      outline: 'none',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      color: 'var(--text-primary)',
      background: 'var(--surface-card)'
    }
  }), (helper || error) && React.createElement('span', {
    style: {
      fontSize: 'var(--text-caption)',
      color: error ? 'var(--error-600)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-en)',
      cursor: 'pointer'
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(),
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      border: `1.5px solid ${checked ? 'var(--brand-primary)' : 'var(--border-strong)'}`,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, checked && React.createElement('span', {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--brand-primary)'
    }
  })), label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-body)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange
}) {
  return React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-en)',
      width: '100%'
    }
  }, label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-body-sm)',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, label), React.createElement('div', {
    style: {
      position: 'relative'
    }
  }, React.createElement('select', {
    value,
    onChange,
    style: {
      width: '100%',
      appearance: 'none',
      fontFamily: 'inherit',
      fontSize: 'var(--text-body)',
      padding: '10px 36px 10px 14px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-default)',
      background: 'var(--surface-card)',
      color: 'var(--text-primary)'
    }
  }, options.map((o, i) => React.createElement('option', {
    key: i,
    value: o
  }, o))), React.createElement('img', {
    src: 'https://unpkg.com/lucide-static@latest/icons/chevron-down.svg',
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      width: 16,
      height: 16,
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  label
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-en)',
      cursor: 'pointer'
    }
  }, React.createElement('span', {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 40,
      height: 24,
      borderRadius: 'var(--radius-pill)',
      background: checked ? 'var(--brand-primary)' : 'var(--gray-300)',
      position: 'relative',
      transition: 'background .15s ease',
      flexShrink: 0
    }
  }, React.createElement('span', {
    style: {
      position: 'absolute',
      top: 3,
      left: checked ? 19 : 3,
      width: 18,
      height: 18,
      borderRadius: '50%',
      background: '#fff',
      transition: 'left .15s ease',
      boxShadow: 'var(--shadow-sm)'
    }
  })), label && React.createElement('span', {
    style: {
      fontSize: 'var(--text-body)',
      color: 'var(--text-primary)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  active,
  onChange
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 20,
      borderBottom: '1px solid var(--border-default)',
      fontFamily: 'var(--font-en)'
    }
  }, tabs.map((t, i) => React.createElement('button', {
    key: i,
    onClick: () => onChange && onChange(t),
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '10px 2px',
      fontSize: 'var(--text-body)',
      fontWeight: t === active ? 700 : 400,
      color: t === active ? 'var(--brand-primary)' : 'var(--text-secondary)',
      borderBottom: t === active ? '2px solid var(--brand-accent)' : '2px solid transparent',
      marginBottom: -1
    }
  }, t)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(19,16,71,0.45)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100
    },
    onClick: onClose
  }, React.createElement('div', {
    onClick: e => e.stopPropagation(),
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      padding: 24,
      minWidth: 320,
      maxWidth: '90%',
      fontFamily: 'var(--font-en)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 14
    }
  }, React.createElement('h3', {
    style: {
      margin: 0,
      fontSize: 'var(--text-h3)',
      color: 'var(--text-primary)'
    }
  }, title), React.createElement('img', {
    src: 'https://unpkg.com/lucide-static@latest/icons/x.svg',
    onClick: onClose,
    style: {
      width: 18,
      height: 18,
      cursor: 'pointer'
    }
  })), children));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-banking/AccountScreen.jsx
try { (() => {
const ic = n => `https://unpkg.com/lucide-static@latest/icons/${n}.svg`;
function AccountScreen({
  onBack
}) {
  const rows = [['user', 'Personal Information'], ['shield', 'Security & PIN'], ['bell', 'Notifications'], ['globe', 'Language / ພາສາ'], ['circle-help', 'Help & Support'], ['log-out', 'Log Out']];
  return React.createElement('div', {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-en)'
    }
  }, React.createElement('div', {
    style: {
      background: 'var(--brand-primary)',
      color: '#fff',
      padding: '52px 20px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, React.createElement('img', {
    src: ic('arrow-left'),
    onClick: onBack,
    style: {
      width: 20,
      height: 20,
      filter: 'invert(1)',
      cursor: 'pointer'
    }
  }), React.createElement('div', {
    style: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      background: 'var(--gold-400)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      color: 'var(--navy-800)'
    }
  }, 'S'), React.createElement('div', {}, React.createElement('div', {
    style: {
      fontWeight: 700
    }
  }, 'Somchai Vongsa'), React.createElement('div', {
    style: {
      fontSize: 12,
      color: 'var(--red-100)'
    }
  }, 'somchai.v@example.com'))), React.createElement('div', {
    style: {
      padding: '14px 16px',
      flex: 1
    }
  }, rows.map(([icon, label], i) => React.createElement('div', {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: '#fff',
      borderRadius: 12,
      padding: '13px 14px',
      marginBottom: 8,
      boxShadow: 'var(--shadow-sm)',
      cursor: 'pointer'
    }
  }, React.createElement('img', {
    src: ic(icon),
    style: {
      width: 18,
      height: 18,
      color: 'var(--brand-primary)'
    }
  }), React.createElement('div', {
    style: {
      flex: 1,
      fontSize: 14,
      color: label === 'Log Out' ? 'var(--error-600)' : 'var(--text-primary)'
    }
  }, label), label !== 'Log Out' && React.createElement('img', {
    src: ic('chevron-right'),
    style: {
      width: 16,
      height: 16,
      opacity: 0.4
    }
  })))));
}
window.AccountScreen = AccountScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-banking/AccountScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-banking/HomeScreen.jsx
try { (() => {
const ic = n => `https://unpkg.com/lucide-static@latest/icons/${n}.svg`;
function HomeScreen({
  onNav
}) {
  const actions = [['arrow-up-right', 'Transfer', 'transfer'], ['qr-code', 'Scan Pay', null], ['receipt', 'Bills', null], ['smartphone', 'Top Up', null]];
  return React.createElement('div', {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-en)'
    }
  }, React.createElement('div', {
    style: {
      background: 'var(--brand-primary)',
      color: '#fff',
      padding: '52px 20px 44px',
      borderRadius: '0 0 24px 24px'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, React.createElement('div', {}, React.createElement('div', {
    style: {
      fontSize: 13,
      color: 'var(--red-100)'
    }
  }, 'Good afternoon,'), React.createElement('div', {
    style: {
      fontSize: 18,
      fontWeight: 700
    }
  }, 'Somchai V.')), React.createElement('img', {
    src: ic('bell'),
    style: {
      width: 22,
      height: 22,
      filter: 'invert(1)'
    }
  })), React.createElement('div', {
    style: {
      marginTop: 22
    }
  }, React.createElement('div', {
    style: {
      fontSize: 12,
      color: 'var(--red-100)'
    }
  }, 'Savings · 0100-4471-002'), React.createElement('div', {
    style: {
      fontSize: 30,
      fontWeight: 700,
      marginTop: 4
    }
  }, '2,450,000 ', React.createElement('span', {
    style: {
      fontSize: 15,
      fontWeight: 400
    }
  }, 'LAK')))), React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '18px 24px 6px'
    }
  }, actions.map(([icon, label, target], i) => React.createElement('div', {
    key: i,
    onClick: () => target && onNav(target),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      cursor: 'pointer'
    }
  }, React.createElement('div', {
    style: {
      width: 48,
      height: 48,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement('img', {
    src: ic(icon),
    style: {
      width: 20,
      height: 20
    }
  })), React.createElement('span', {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)'
    }
  }, label)))), React.createElement('div', {
    style: {
      padding: '10px 20px',
      flex: 1,
      overflow: 'auto'
    }
  }, React.createElement('div', {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-primary)',
      margin: '10px 0'
    }
  }, 'Recent Transactions'), [['Transfer to Vilayvanh S.', '-150,000 LAK', 'arrow-up-right'], ['Salary Deposit', '+4,200,000 LAK', 'arrow-down-left'], ['EDL Bill Payment', '-320,000 LAK', 'zap']].map(([t, a, icon], i) => React.createElement('div', {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: '#fff',
      borderRadius: 12,
      padding: '10px 12px',
      marginBottom: 8,
      boxShadow: 'var(--shadow-sm)'
    }
  }, React.createElement('div', {
    style: {
      width: 34,
      height: 34,
      borderRadius: '50%',
      background: 'var(--red-50)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement('img', {
    src: ic(icon),
    style: {
      width: 16,
      height: 16
    }
  })), React.createElement('div', {
    style: {
      flex: 1,
      fontSize: 13,
      color: 'var(--text-primary)'
    }
  }, t), React.createElement('div', {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: a[0] === '+' ? 'var(--success-600)' : 'var(--text-primary)'
    }
  }, a)))), React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'space-around',
      padding: '10px 0',
      borderTop: '1px solid var(--border-default)',
      background: '#fff'
    }
  }, [['home', 'Home'], ['credit-card', 'Cards'], ['pie-chart', 'Insights'], ['user', 'Profile']].map(([icon, label], i) => React.createElement('div', {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 3,
      color: i === 0 ? 'var(--brand-primary)' : 'var(--text-muted)'
    }
  }, React.createElement('img', {
    src: ic(icon),
    style: {
      width: 20,
      height: 20
    }
  }), React.createElement('span', {
    style: {
      fontSize: 10
    }
  }, label)))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-banking/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-banking/LoginScreen.jsx
try { (() => {
const {
  useState
} = React;
function LoginScreen({
  onLogin
}) {
  const [pin, setPin] = useState('');
  return React.createElement('div', {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--brand-primary)',
      fontFamily: 'var(--font-en)',
      color: '#fff',
      padding: '48px 28px 32px'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginTop: 24
    }
  }, React.createElement('img', {
    src: '../../assets/logo.png',
    style: {
      width: 72,
      height: 72,
      borderRadius: '50%',
      background: '#fff',
      padding: 4
    }
  }), React.createElement('div', {
    style: {
      marginTop: 14,
      fontWeight: 700,
      fontSize: 20,
      letterSpacing: 0.5
    }
  }, 'BCEL One'), React.createElement('div', {
    style: {
      fontSize: 13,
      color: 'var(--red-100)',
      marginTop: 4
    }
  }, 'ທະນາຄານການຄ້າຕ່າງປະເທດລາວ')), React.createElement('div', {
    style: {
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, React.createElement('span', {
    style: {
      fontSize: 13,
      color: 'var(--red-100)'
    }
  }, 'Username'), React.createElement('input', {
    placeholder: 'somchai.v',
    style: {
      padding: '12px 14px',
      borderRadius: 10,
      border: 'none',
      fontSize: 15,
      fontFamily: 'inherit'
    }
  })), React.createElement('label', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, React.createElement('span', {
    style: {
      fontSize: 13,
      color: 'var(--red-100)'
    }
  }, 'PIN'), React.createElement('input', {
    type: 'password',
    value: pin,
    onChange: e => setPin(e.target.value),
    placeholder: '••••',
    style: {
      padding: '12px 14px',
      borderRadius: 10,
      border: 'none',
      fontSize: 15,
      fontFamily: 'inherit'
    }
  })), React.createElement('button', {
    onClick: onLogin,
    style: {
      marginTop: 6,
      background: 'var(--brand-accent)',
      color: '#fff',
      border: 'none',
      borderRadius: 10,
      padding: '14px',
      fontWeight: 700,
      fontSize: 16,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, 'Log In'), React.createElement('div', {
    style: {
      textAlign: 'center',
      fontSize: 13,
      color: 'var(--red-100)',
      marginTop: 4
    }
  }, 'Forgot PIN? Contact your branch.')));
}
window.LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-banking/LoginScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-banking/TransferScreen.jsx
try { (() => {
const {
  useState
} = React;
const ic = n => `https://unpkg.com/lucide-static@latest/icons/${n}.svg`;
function TransferScreen({
  onBack,
  onConfirm
}) {
  const [amount, setAmount] = useState('500,000');
  return React.createElement('div', {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-en)'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '52px 18px 16px',
      background: '#fff',
      borderBottom: '1px solid var(--border-default)'
    }
  }, React.createElement('img', {
    src: ic('arrow-left'),
    onClick: onBack,
    style: {
      width: 20,
      height: 20,
      cursor: 'pointer'
    }
  }), React.createElement('div', {
    style: {
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-primary)'
    }
  }, 'Transfer Money')), React.createElement('div', {
    style: {
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      flex: 1
    }
  }, React.createElement('div', {
    style: {
      background: '#fff',
      borderRadius: 14,
      padding: 16,
      boxShadow: 'var(--shadow-sm)'
    }
  }, React.createElement('div', {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, 'To'), React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 8
    }
  }, React.createElement('div', {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'var(--gold-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 700,
      color: 'var(--gold-600)'
    }
  }, 'V'), React.createElement('div', {}, React.createElement('div', {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, 'Vilayvanh S.'), React.createElement('div', {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, 'BCEL · 0100-9821-114')))), React.createElement('div', {
    style: {
      background: '#fff',
      borderRadius: 14,
      padding: 16,
      boxShadow: 'var(--shadow-sm)'
    }
  }, React.createElement('div', {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, 'Amount (LAK)'), React.createElement('input', {
    value: amount,
    onChange: e => setAmount(e.target.value),
    style: {
      border: 'none',
      fontSize: 28,
      fontWeight: 700,
      color: 'var(--brand-primary)',
      width: '100%',
      marginTop: 4,
      fontFamily: 'inherit'
    }
  })), React.createElement('label', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: 'var(--text-secondary)'
    }
  }, React.createElement('input', {
    type: 'checkbox',
    defaultChecked: true
  }), 'Save as favorite recipient')), React.createElement('div', {
    style: {
      padding: 20
    }
  }, React.createElement('button', {
    onClick: onConfirm,
    style: {
      width: '100%',
      background: 'var(--brand-accent)',
      color: '#fff',
      border: 'none',
      borderRadius: 10,
      padding: 14,
      fontWeight: 700,
      fontSize: 16,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, 'Review Transfer')));
}
window.TransferScreen = TransferScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-banking/TransferScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-banking/ios-frame.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).

/* BEGIN USAGE */
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports (to window): IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard
//
// Usage — wrap your screen content in <IOSDevice> to get the bezel, status bar
// and home indicator (props: title, dark, keyboard):
//
//   <IOSDevice title="Settings">
//     ...your screen content...
//   </IOSDevice>
//   <IOSDevice dark title="Search" keyboard>…</IOSDevice>
/* END USAGE */

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return (
    /*#__PURE__*/
    // data-om-starter: inert presence marker — Claude Design's starter-usage
    // probe reads it; it renders nothing. Keep it on this root element.
    React.createElement("div", {
      "data-om-starter": "ios-frame",
      style: {
        width,
        height,
        borderRadius: 48,
        overflow: 'hidden',
        position: 'relative',
        background: dark ? '#000' : '#F2F2F7',
        boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
        fontFamily: '-apple-system, system-ui, sans-serif',
        WebkitFontSmoothing: 'antialiased'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 11,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 126,
        height: 37,
        borderRadius: 24,
        background: '#000',
        zIndex: 50
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10
      }
    }, /*#__PURE__*/React.createElement(IOSStatusBar, {
      dark: dark
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }
    }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
      title: title,
      dark: dark
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflow: 'auto'
      }
    }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
      dark: dark
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        height: 34,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingBottom: 8,
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 139,
        height: 5,
        borderRadius: 100,
        background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
      }
    })))
  );
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-banking/ios-frame.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Dialog = __ds_scope.Dialog;

})();
