import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import ViewCount from './ViewCount';

// Reusable card used on the Home, Search, Favorites and Planner pages.
// "children" lets each page add its own buttons under the card.
export default function RecipeCard({ meal, children }) {
  const { mealName } = useLanguage();
  const name = mealName(meal);
  return (
    <article className="card">
      <Link to={`/recipe/${meal.idMeal}`} className="card-link">
        <img src={meal.strMealThumb} alt={name} loading="lazy" />
        <h3>{name}</h3>
        <ViewCount idMeal={meal.idMeal} />
      </Link>
      {children && <div className="card-actions">{children}</div>}
    </article>
  );
}
