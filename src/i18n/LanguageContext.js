import { createContext } from 'react';
import lo from './lo.json';
import en from './en.json';
import zh from './zh.json';

export const DICTIONARIES = { lo, en, zh };
export const LANGUAGES = [
  { code: 'lo', label: 'ລາວ' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
];
export const STORAGE_KEY = 'bcel.lang';
export const DEFAULT_LANG = 'lo';

export const LanguageContext = createContext(null);

export function getPath(dict, path) {
  return path.split('.').reduce((node, key) => (node && typeof node === 'object' ? node[key] : undefined), dict);
}
