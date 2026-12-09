import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getMealsByCuisine, pickRandom } from '../api/mealdb';
import RecipeGrid from './RecipeGrid';

// Shown to logged-in users: their favorite cuisine (chosen at sign up) and a few of its dishes
export default function FavoriteCuisine() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [meals, setMeals] = useState([]);
  const cuisine = profile?.favoriteCuisine;

  useEffect(() => {
    if (!cuisine) return;
    getMealsByCuisine(cuisine)
      .then((list) => setMeals(pickRandom(list, 4)))
      .catch(() => setMeals([]));
  }, [cuisine]);

  if (!cuisine) return null;

  return (
    <section className="favorite-cuisine" aria-labelledby="favorite-cuisine-title">
      <h2 id="favorite-cuisine-title">{t('profile.favoriteCuisine', { cuisine: t(cuisine) })}</h2>
      {meals.length > 0 && <RecipeGrid meals={meals} />}
      <p>
        <Link to={`/search?cuisine=${encodeURIComponent(cuisine)}`}>{t('profile.seeAll', { cuisine: t(cuisine) })}</Link>
      </p>
    </section>
  );
}
