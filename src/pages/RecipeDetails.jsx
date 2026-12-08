import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import { getMealById, getIngredients } from '../api/mealdb';
import { useAuth } from '../contexts/AuthContext';
import { usePlanner, DAYS } from '../contexts/PlannerContext';
import Message from '../components/Message';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite, addToPlan } = usePlanner();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [day, setDay] = useState(DAYS[0]);
  const [planMessage, setPlanMessage] = useState('');

  useEffect(() => {
    async function fetchMeal() {
      setLoading(true);
      setError('');
      try {
        const data = await getMealById(id);
        if (data) {
          setMeal(data);
        } else {
          setError('This recipe does not exist.');
        }
      } catch {
        setError('Could not load this recipe. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchMeal();
  }, [id]);

  function handleAddToPlan(e) {
    e.preventDefault();
    const added = addToPlan(day, meal);
    setPlanMessage(added ? `Added to ${day}.` : `This recipe is already planned for ${day}.`);
  }

  if (loading) return <Message>Loading recipe...</Message>;
  if (error) {
    return (
      <>
        <Message type="error">{error}</Message>
        <button className="btn" onClick={() => navigate(-1)}>Go back</button>
      </>
    );
  }

  const ingredients = getIngredients(meal);
  const steps = meal.strInstructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== '');
  const favorite = isFavorite(meal.idMeal);

  return (
    <article className="details">
      <button className="link-button" onClick={() => navigate(-1)}>← Back</button>

      <div className="details-top">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="details-image" />

        <div>
          <h1>{meal.strMeal}</h1>
          <p className="tags">
            <span className="tag">{meal.strCategory}</span>
            <span className="tag">{meal.strArea}</span>
          </p>

          {user ? (
            <div className="details-actions">
              <button
                className={favorite ? 'btn btn-outline' : 'btn'}
                onClick={() => toggleFavorite(meal)}
                aria-pressed={favorite}
              >
                {favorite ? '★ Remove from favorites' : '☆ Add to favorites'}
              </button>

              <form className="plan-form" onSubmit={handleAddToPlan}>
                <label htmlFor="day-select">Add to meal plan:</label>
                <select
                  id="day-select"
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value);
                    setPlanMessage('');
                  }}
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <button type="submit" className="btn btn-outline">Add</button>
              </form>
              {planMessage && <Message type="success">{planMessage}</Message>}
            </div>
          ) : (
            <Message>
              <Link to="/login" state={{ from: `/recipe/${meal.idMeal}` }}>Log in</Link> to save
              this recipe or add it to your meal plan.
            </Message>
          )}

          {meal.strYoutube && (
            <p>
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                Watch the video on YouTube
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="details-body">
        <section aria-labelledby="ingredients-title">
          <h2 id="ingredients-title">Ingredients</h2>
          <ul className="ingredients">
            {ingredients.map((item, index) => (
              <li key={index}>
                <span>{item.name}</span>
                <span className="measure">{item.measure}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="steps-title">
          <h2 id="steps-title">Instructions</h2>
          <ol className="instructions">
            {steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
