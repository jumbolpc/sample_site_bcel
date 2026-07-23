const LOCALES = { lo: 'lo-LA', en: 'en-US', zh: 'zh-CN' };

export function formatCurrency(amount, currency = 'LAK', lang = 'lo') {
  const locale = LOCALES[lang] || LOCALES.lo;
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      currencyDisplay: 'code',
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${new Intl.NumberFormat(locale).format(amount)} ${currency}`;
  }
}

export function formatNumber(amount, lang = 'lo') {
  const locale = LOCALES[lang] || LOCALES.lo;
  return new Intl.NumberFormat(locale).format(amount);
}
