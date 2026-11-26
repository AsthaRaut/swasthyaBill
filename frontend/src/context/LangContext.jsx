import { createContext, useContext, useState } from 'react';
import { T } from '../data/translations.js';

const LangContext = createContext(null);
export const useLang = () => useContext(LangContext);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('swasthyabill_lang') === 'hi' ? 'hi' : 'en'; } catch { return 'en'; }
  });

  const setLang = (next) => {
    setLangState(next);
    try { localStorage.setItem('swasthyabill_lang', next); } catch { /* ignore */ }
  };

  return <LangContext.Provider value={{ lang, setLang, t: T[lang] }}>{children}</LangContext.Provider>;
}
