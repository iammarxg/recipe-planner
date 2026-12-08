import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { getRandomMeal } from '../api/mealdb';
import { useAuth } from '../contexts/AuthContext';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import Message from '../components/Message';

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch a random "recipe of the day" (button click also calls this)
  async function loadRandomMeal() {
    setLoading(true);
    setError('');
    try {
      const randomMeal = await getRandomMeal();
      setMeal(randomMeal);
    } catch {
      setError('Could not load a recipe. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRandomMeal();
  }, []);

  function handleSearch(text) {
    navigate(`/search?q=${encodeURIComponent(text)}`);
  }

  return (
    <>
      <section className="hero">
        <h1>Plan your week, one meal at a time</h1>
        <p>
          Busy students and families waste time every day deciding what to cook.
          Recipe Planner helps you find recipes, save your favorites and build a
          weekly meal plan in one place.
        </p>
        <SearchBar onSearch={handleSearch} />
        {!user && (
          <p className="hero-note">
            <Link to="/signup">Create a free account</Link> to save favorites and plan your week.
          </p>
        )}
      </section>

      <section className="section" aria-labelledby="random-title">
        <div className="section-header">
          <h2 id="random-title">Need an idea? Try this recipe</h2>
          <button className="btn btn-outline" onClick={loadRandomMeal} disabled={loading}>
            Show another
          </button>
        </div>
        {loading && <Message>Loading a recipe...</Message>}
        {error && <Message type="error">{error}</Message>}
        {!loading && meal && (
          <div className="featured">
            <RecipeCard meal={meal} />
            <div>
              <p><strong>Category:</strong> {meal.strCategory}</p>
              <p><strong>Cuisine:</strong> {meal.strArea}</p>
              <Link to={`/recipe/${meal.idMeal}`} className="btn">View recipe</Link>
            </div>
          </div>
        )}
      </section>

      <section className="section" aria-labelledby="features-title">
        <h2 id="features-title">How it works</h2>
        <ol className="steps">
          <li><strong>Search</strong> recipes by name or browse by category.</li>
          <li><strong>Save</strong> the recipes you like to your favorites.</li>
          <li><strong>Plan</strong> your meals for every day of the week.</li>
        </ol>
      </section>
    </>
  );
}
