import { Link } from 'react-router';

// Reusable card used on the Home, Search, Favorites and Planner pages.
// "children" lets each page add its own buttons under the card.
export default function RecipeCard({ meal, children }) {
  return (
    <article className="card">
      <Link to={`/recipe/${meal.idMeal}`} className="card-link">
        <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
        <h3>{meal.strMeal}</h3>
      </Link>
      {children && <div className="card-actions">{children}</div>}
    </article>
  );
}
