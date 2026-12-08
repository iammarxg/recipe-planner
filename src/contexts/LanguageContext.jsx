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

// Arabic recipe text (names, ingredients, steps) lives in public/arabic.json.
// It is big, so it is only downloaded once, the first time Arabic is chosen.
let arabicPromise = null;
function loadArabicRecipes() {
  if (!arabicPromise) {
    arabicPromise = fetch(`${import.meta.env.BASE_URL}arabic.json`)
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => {
        arabicPromise = null;
        return {};
      });
  }
  return arabicPromise;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getSavedLanguage);
  const [arabicRecipes, setArabicRecipes] = useState({});

  useEffect(() => {
    if (language === 'ar') {
      loadArabicRecipes().then(setArabicRecipes);
    }
  }, [language]);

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

  // Returns the Arabic version of a recipe ({ name, ingredients, measures, steps }),
  // or null when the site is in English or no translation exists.
  function arabicRecipe(meal) {
    if (language !== 'ar' || !meal) return null;
    return arabicRecipes[meal.idMeal] || null;
  }

  // Recipe name in the current language
  function mealName(meal) {
    return arabicRecipe(meal)?.name || meal.strMeal;
  }

  const value = { language, toggleLanguage, t, arabicRecipe, mealName };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
