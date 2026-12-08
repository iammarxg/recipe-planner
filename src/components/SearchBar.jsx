import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

// Search form with validation and keyboard shortcuts:
//   "/"    -> jumps to the search box from anywhere on the page
//   Escape -> clears the search box
export default function SearchBar({ initialValue = '', onSearch }) {
  const [text, setText] = useState(initialValue);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    setText(initialValue);
  }, [initialValue]);

  useEffect(() => {
    function handleShortcut(e) {
      const typing = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';
      if (e.key === '/' && !typing) {
        e.preventDefault();
        inputRef.current.focus();
      }
    }
    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      setText('');
      setError('');
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const value = text.trim();

    if (value.length < 2) {
      setError('search.tooShort');
      return;
    }
    // English or Arabic letters (\u0600-\u06FF is the Arabic block)
    if (!/^[a-zA-Z\u0600-\u06FF\s'-]+$/.test(value)) {
      setError('search.lettersOnly');
      return;
    }

    setError('');
    onSearch(value);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} noValidate role="search">
      <label htmlFor="search-input" className="visually-hidden">
        {t('search.label')}
      </label>
      <input
        id="search-input"
        ref={inputRef}
        type="search"
        placeholder={t('search.placeholder')}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'search-error' : undefined}
      />
      <button type="submit" className="btn">{t('search.button')}</button>
      {error && (
        <p id="search-error" className="field-error" role="alert">
          {t(error)}
        </p>
      )}
    </form>
  );
}
