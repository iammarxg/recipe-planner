import { useState, useEffect } from 'react';
import FavoriteCuisine from '../components/FavoriteCuisine';
import { Link, useNavigate } from 'react-router';
import { getRandomMeal, getAllMeals, pickRandom, HALAL_CUISINES } from '../api/mealdb';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import RecipeGrid from '../components/RecipeGrid';
import Message from '../components/Message';

export default function Home() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [arabicMeals, setArabicMeals] = useState([]);

  // Load 8 random recipes from Arabic and Middle Eastern cuisines
  useEffect(() => {
    getAllMeals()
      .then((meals) => {
        const fromCuisines = meals.filter((m) => HALAL_CUISINES.includes(m.strArea));
        setArabicMeals(pickRandom(fromCuisines, 8));
      })
      .catch(() => setArabicMeals([]));
  }, []);

  // Fetch a random "recipe idea" (the button also calls this)
  async function loadRandomMeal() {
    setLoading(true);
    setError('');
    try {
      const randomMeal = await getRandomMeal();
      setMeal(randomMeal);
    } catch {
      setError(t('home.loadError'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRandomMeal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(text) {
    navigate(`/search?q=${encodeURIComponent(text)}`);
  }

  return (
    <>
      <section className="hero">
        <h1>{t('home.title')}</h1>
        <p>{t('home.intro')}</p>
        <p className="halal-badge">{t('home.halal')}</p>
        <SearchBar onSearch={handleSearch} />
        {!user && (
          <p className="hero-note">
            <Link to="/signup">{t('home.createAccount')}</Link> {t('home.createAccountText')}
          </p>
        )}
      </section>

      <FavoriteCuisine />

      <section className="section" aria-labelledby="random-title">
        <div className="section-header">
          <h2 id="random-title">{t('home.ideaTitle')}</h2>
          <button className="btn btn-outline" onClick={loadRandomMeal} disabled={loading}>
            {t('home.showAnother')}
          </button>
        </div>
        {loading && <Message>{t('home.loadingRecipe')}</Message>}
        {error && <Message type="error">{error}</Message>}
        {!loading && meal && (
          <div className="featured">
            <RecipeCard meal={meal} />
            <div>
              <p><strong>{t('home.category')}</strong> {t(meal.strCategory)}</p>
              {meal.strArea && <p><strong>{t('home.cuisine')}</strong> {t(meal.strArea)}</p>}
              <Link to={`/recipe/${meal.idMeal}`} className="btn">{t('home.viewRecipe')}</Link>
            </div>
          </div>
        )}
      </section>

      {arabicMeals.length > 0 && (
        <section className="section" aria-labelledby="arabic-title">
          <div className="section-header">
            <h2 id="arabic-title">{t('home.arabicTitle')}</h2>
            <Link to="/search?cuisine=Saudi%20Arabian" className="btn btn-outline">
              {t('home.browseCuisines')}
            </Link>
          </div>
          <RecipeGrid meals={arabicMeals} />
        </section>
      )}

      <section className="section" aria-labelledby="features-title">
        <h2 id="features-title">{t('home.howTitle')}</h2>
        <ol className="steps">
          <li><strong>{t('home.step1Bold')}</strong> {t('home.step1')}</li>
          <li><strong>{t('home.step2Bold')}</strong> {t('home.step2')}</li>
          <li><strong>{t('home.step3Bold')}</strong> {t('home.step3')}</li>
        </ol>
      </section>
    </>
  );
}
