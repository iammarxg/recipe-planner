import { createContext, useContext, useState, useEffect } from 'react';
import translations from '../i18n/translations';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

function getSavedLanguage() {
  try {
    return localStorage.getItem('recipe-planner-language') === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getSavedLanguage);

  // Update <html lang="..." dir="..."> so the browser lays the page out right-to-left for Arabic
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('recipe-planner-language', language);
    } catch {
      // ignore: the app still works, it just won't remember the language
    }
  }, [language]);

  function toggleLanguage() {
    setLanguage(language === 'en' ? 'ar' : 'en');
  }

  // t('key', { name: 'value' }) returns the text in the current language.
  // If a key has no translation, the key itself is shown (useful for category names).
  function t(key, values = {}) {
    let text = translations[language][key] ?? translations.en[key] ?? key;
    Object.keys(values).forEach((name) => {
      text = text.replace(`{${name}}`, values[name]);
    });
    return text;
  }

  const value = { language, toggleLanguage, t };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
