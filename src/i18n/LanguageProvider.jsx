import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_LANG, DICTIONARIES, LanguageContext, STORAGE_KEY, getPath } from './LanguageContext';
import { loadZhFont } from './loadZhFont';

function readInitialLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return DICTIONARIES[stored] ? stored : DEFAULT_LANG;
}

function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
    if (lang === 'zh') loadZhFont();
  }, [lang]);

  const value = useMemo(() => {
    const dict = DICTIONARIES[lang];
    const fallbackDict = DICTIONARIES[DEFAULT_LANG];

    function t(path) {
      const value = getPath(dict, path);
      if (value !== undefined) return value;
      return getPath(fallbackDict, path) ?? path;
    }

    return { lang, setLang, t };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export default LanguageProvider;
