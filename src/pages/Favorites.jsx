import { Link } from 'react-router';
import { usePlanner } from '../contexts/PlannerContext';
import RecipeCard from '../components/RecipeCard';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';

// Protected page: only logged-in users can see it
export default function Favorites() {
  const { favorites, toggleFavorite } = usePlanner();
  const { t } = useLanguage();

  return (
    <>
      <h1>{t('favorites.title')}</h1>
      {favorites.length === 0 ? (
        <Message>
          {t('favorites.empty')} <Link to="/search">{t('favorites.searchLink')}</Link>{' '}
          {t('favorites.emptyEnd')}
        </Message>
      ) : (
        <div className="grid">
          {favorites.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal}>
              <button className="btn btn-small btn-outline" onClick={() => toggleFavorite(meal)}>
                {t('favorites.remove')}
              </button>
            </RecipeCard>
          ))}
        </div>
      )}
    </>
  );
}
