import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import {
  searchMeals,
  getMealsByCategory,
  getMealsByCuisine,
  getCategories,
  HALAL_CUISINES,
} from '../api/mealdb';
import SearchBar from '../components/SearchBar';
import RecipeGrid from '../components/RecipeGrid';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';
import { addCuisineView } from '../api/firestore';

export default function Search() {
  // The search is saved in the URL (?q=pasta, ?category=Beef or ?cuisine=Turkish),
  // so the Back button and page refresh keep the results.
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const cuisine = searchParams.get('cuisine') || '';

  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // View count of the cuisine the user just clicked: { name, count }
  const [cuisineViews, setCuisineViews] = useState(null);

  // Clicking a cuisine counts one view, then shows the total next to that cuisine
  async function handleCuisineClick(name) {
    setSearchParams({ cuisine: name });
    setCuisineViews(null);
    const count = await addCuisineView(name);
    if (count !== null) setCuisineViews({ name, count });
  }

  // Load the category list once when the page opens
  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  // Fetch recipes whenever the search text, category or cuisine changes
  useEffect(() => {
    if (!query && !category && !cuisine) {
      setMeals([]);
      return;
    }

    let ignore = false; // ignore old responses if the user searches again quickly

    async function fetchMeals() {
      setLoading(true);
      setError('');
      try {
        let results;
        if (query) {
          results = await searchMeals(query);
        } else if (category) {
          results = await getMealsByCategory(category);
        } else {
          results = await getMealsByCuisine(cuisine);
        }
        if (!ignore) setMeals(results);
      } catch {
        if (!ignore) setError('search.error');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchMeals();
    return () => {
      ignore = true;
    };
  }, [query, category, cuisine]);

  function handleSearch(text) {
    setSearchParams({ q: text });
  }

  const hasSearched = query || category || cuisine;

  return (
    <>
      <h1>{t('search.title')}</h1>
      <p className="muted">{t('search.hint')}</p>
      <SearchBar initialValue={query} onSearch={handleSearch} />

      <section aria-labelledby="cuisines-title" className="section">
        <h2 id="cuisines-title" className="small-title">{t('search.cuisinesTitle')}</h2>
        <div className="chips">
          {HALAL_CUISINES.map((name) => (
            <button
              key={name}
              className={name === cuisine ? 'chip active' : 'chip'}
              aria-pressed={name === cuisine}
              onClick={() => handleCuisineClick(name)}
            >
              {t(name)}
              {cuisineViews?.name === name && name === cuisine && (
                <span className="chip-views">
                  👁 {t(cuisineViews.count === 1 ? 'views.one' : 'views.many', { count: cuisineViews.count })}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="categories-title" className="section">
        <h2 id="categories-title" className="small-title">{t('search.categoriesTitle')}</h2>
        <div className="chips">
          {categories.map((c) => (
            <button
              key={c.idCategory}
              className={c.strCategory === category ? 'chip active' : 'chip'}
              aria-pressed={c.strCategory === category}
              onClick={() => setSearchParams({ category: c.strCategory })}
            >
              {t(c.strCategory)}
            </button>
          ))}
        </div>
      </section>

      <section aria-live="polite" className="section">
        {loading && <Message>{t('search.loading')}</Message>}
        {error && <Message type="error">{t(error)}</Message>}

        {!loading && !error && hasSearched && (
          <>
            <h2 className="small-title results-title">
              <span>
                {meals.length === 1
                  ? t('search.oneResult', { query: query || t(category || cuisine) })
                  : t('search.results', { count: meals.length, query: query || t(category || cuisine) })}
              </span>
              {/* The clicked cuisine's view count, at the far end of the heading */}
              {!query && cuisine && cuisineViews?.name === cuisine && (
                <span className="results-views">
                  👁 {t(cuisineViews.count === 1 ? 'views.one' : 'views.many', { count: cuisineViews.count })}
                </span>
              )}
            </h2>
            {meals.length === 0 ? (
              <Message>{t('search.noResults')}</Message>
            ) : (
              <RecipeGrid meals={meals} />
            )}
          </>
        )}

        {!hasSearched && <Message>{t('search.start')}</Message>}
      </section>
    </>
  );
}
