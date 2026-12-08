import { useState, useEffect, useRef } from 'react';

// Search form with validation and keyboard shortcuts:
//   "/"    -> jumps to the search box from anywhere on the page
//   Escape -> clears the search box
export default function SearchBar({ initialValue = '', onSearch }) {
  const [text, setText] = useState(initialValue);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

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
      setError('Please type at least 2 characters.');
      return;
    }
    if (!/^[a-zA-Z\s'-]+$/.test(value)) {
      setError('Please use English letters only (for example: chicken).');
      return;
    }

    setError('');
    onSearch(value);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} noValidate role="search">
      <label htmlFor="search-input" className="visually-hidden">
        Search recipes by name
      </label>
      <input
        id="search-input"
        ref={inputRef}
        type="search"
        placeholder='Search recipes, e.g. "pasta"  (press / to focus)'
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? 'search-error' : undefined}
      />
      <button type="submit" className="btn">Search</button>
      {error && (
        <p id="search-error" className="field-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
