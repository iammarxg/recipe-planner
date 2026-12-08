import { Link } from 'react-router';
import { usePlanner } from '../contexts/PlannerContext';
import RecipeCard from '../components/RecipeCard';
import Message from '../components/Message';

// Protected page: only logged-in users can see it
export default function Favorites() {
  const { favorites, toggleFavorite } = usePlanner();

  return (
    <>
      <h1>My favorite recipes</h1>
      {favorites.length === 0 ? (
        <Message>
          You have no favorites yet. <Link to="/search">Search for recipes</Link> and press
          &quot;Add to favorites&quot;.
        </Message>
      ) : (
        <div className="grid">
          {favorites.map((meal) => (
            <RecipeCard key={meal.idMeal} meal={meal}>
              <button className="btn btn-small btn-outline" onClick={() => toggleFavorite(meal)}>
                Remove
              </button>
            </RecipeCard>
          ))}
        </div>
      )}
    </>
  );
}
