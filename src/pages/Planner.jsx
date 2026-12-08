import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { usePlanner, DAYS } from '../contexts/PlannerContext';
import Message from '../components/Message';

// Protected page: the user's weekly meal plan
export default function Planner() {
  const { user } = useAuth();
  const { plan, removeFromPlan, clearPlan } = usePlanner();

  const totalMeals = DAYS.reduce((sum, day) => sum + plan[day].length, 0);

  function handleClear() {
    if (window.confirm('Remove all meals from this week?')) {
      clearPlan();
    }
  }

  return (
    <>
      <div className="section-header">
        <div>
          <h1>My meal plan</h1>
          <p className="muted">
            Signed in as {user.email} · {totalMeals} meal{totalMeals !== 1 && 's'} planned
          </p>
        </div>
        {totalMeals > 0 && (
          <button className="btn btn-outline" onClick={handleClear}>Clear week</button>
        )}
      </div>

      {totalMeals === 0 && (
        <Message>
          Your week is empty. Open any recipe and use &quot;Add to meal plan&quot;.{' '}
          <Link to="/search">Find recipes</Link>
        </Message>
      )}

      <div className="week">
        {DAYS.map((day) => (
          <section key={day} className="day" aria-labelledby={`day-${day}`}>
            <h2 id={`day-${day}`}>{day}</h2>
            {plan[day].length === 0 ? (
              <p className="muted">No meals</p>
            ) : (
              <ul>
                {plan[day].map((meal) => (
                  <li key={meal.idMeal} className="day-meal">
                    <img src={meal.strMealThumb} alt="" />
                    <Link to={`/recipe/${meal.idMeal}`}>{meal.strMeal}</Link>
                    <button
                      className="remove-button"
                      onClick={() => removeFromPlan(day, meal.idMeal)}
                      aria-label={`Remove ${meal.strMeal} from ${day}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
