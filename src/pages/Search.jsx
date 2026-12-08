import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { searchMealsByName, getMealsByCategory, getCategories } from '../api/mealdb';
import SearchBar from '../components/SearchBar';
import RecipeGrid from '../components/RecipeGrid';
import Message from '../components/Message';

export default function Search() {
  // The search is saved in the URL (?q=pasta or ?category=Beef),
  // so the Back button and page refresh keep the results.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';

  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load the category list once when the page opens
  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  // Fetch recipes whenever the search text or category changes
  useEffect(() => {
    if (!query && !category) {
      setMeals([]);
      return;
    }

    let ignore = false; // ignore old responses if the user searches again quickly

    async function fetchMeals() {
      setLoading(true);
      setError('');
      try {
        const results = query
          ? await searchMealsByName(query)
          : await getMealsByCategory(category);
        if (!ignore) setMeals(results);
      } catch {
        if (!ignore) setError('Something went wrong while loading recipes. Please try again.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchMeals();
    return () => {
      ignore = true;
    };
  }, [query, category]);

  function handleSearch(text) {
    setSearchParams({ q: text });
  }

  function handleCategoryClick(name) {
    setSearchParams({ category: name });
  }

  const hasSearched = query || category;

  return (
    <>
      <h1>Find a recipe</h1>
      <SearchBar initialValue={query} onSearch={handleSearch} />

      <section aria-labelledby="categories-title" className="section">
        <h2 id="categories-title" className="small-title">Or browse by category</h2>
        <div className="chips">
          {categories.map((c) => (
            <button
              key={c.idCategory}
              className={c.strCategory === category ? 'chip active' : 'chip'}
              aria-pressed={c.strCategory === category}
              onClick={() => handleCategoryClick(c.strCategory)}
            >
              {c.strCategory}
            </button>
          ))}
        </div>
      </section>

      <section aria-live="polite" className="section">
        {loading && <Message>Loading recipes...</Message>}
        {error && <Message type="error">{error}</Message>}

        {!loading && !error && hasSearched && (
          <>
            <h2 className="small-title">
              {meals.length} result{meals.length !== 1 && 's'} for "{query || category}"
            </h2>
            {meals.length === 0 ? (
              <Message>No recipes found. Try another word, like "chicken" or "cake".</Message>
            ) : (
              <RecipeGrid meals={meals} />
            )}
          </>
        )}

        {!hasSearched && <Message>Type a recipe name or pick a category to start.</Message>}
      </section>
    </>
  );
}
