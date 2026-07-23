const LOCALES = { en: 'en-US', zh: 'zh-CN' };

// Many browsers ship reduced ICU data without Lao locale support, so
// Intl.DateTimeFormat('lo-LA', ...) silently falls back to English instead
// of throwing — hand-rolling Lao month names is the only reliable option.
const LAO_MONTHS = [
  'ມັງກອນ',
  'ກຸມພາ',
  'ມີນາ',
  'ເມສາ',
  'ພຶດສະພາ',
  'ມິຖຸນາ',
  'ກໍລະກົດ',
  'ສິງຫາ',
  'ກັນຍາ',
  'ຕຸລາ',
  'ພະຈິກ',
  'ທັນວາ',
];

function formatLaoDate(date) {
  return `${date.getDate()} ${LAO_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDate(isoDate, lang = 'lo') {
  const date = new Date(isoDate);
  if (lang === 'lo') return formatLaoDate(date);

  const locale = LOCALES[lang] || LOCALES.en;
  return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
}
