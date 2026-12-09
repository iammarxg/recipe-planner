import { Link } from 'react-router';
import FavoriteCuisine from '../components/FavoriteCuisine';
import ViewCount from '../components/ViewCount';
import { useAuth } from '../contexts/AuthContext';
import { usePlanner, DAYS } from '../contexts/PlannerContext';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';

// Protected page: the user's weekly meal plan
export default function Planner() {
  const { user } = useAuth();
  const { plan, removeFromPlan, clearPlan } = usePlanner();
  const { t, mealName } = useLanguage();

  const totalMeals = DAYS.reduce((sum, day) => sum + plan[day].length, 0);

  function handleClear() {
    if (window.confirm(t('planner.confirmClear'))) {
      clearPlan();
    }
  }

  return (
    <>
      <FavoriteCuisine />

      <div className="section-header">
        <div>
          <h1>{t('planner.title')}</h1>
          <p className="muted">
            {t('planner.signedInAs', { email: user.email, count: totalMeals })}
          </p>
        </div>
        {totalMeals > 0 && (
          <div className="shopping-actions">
            <Link to="/shopping-list" className="btn">{t('planner.shoppingList')}</Link>
            <button className="btn btn-outline" onClick={handleClear}>{t('planner.clear')}</button>
          </div>
        )}
      </div>

      {totalMeals === 0 && (
        <Message>
          {t('planner.empty')} <Link to="/search">{t('planner.findRecipes')}</Link>
        </Message>
      )}

      <div className="week">
        {DAYS.map((day) => (
          <section key={day} className="day" aria-labelledby={`day-${day}`}>
            <h2 id={`day-${day}`}>{t(day)}</h2>
            {plan[day].length === 0 ? (
              <p className="muted">{t('planner.noMeals')}</p>
            ) : (
              <ul>
                {plan[day].map((meal) => (
                  <li key={meal.idMeal} className="day-meal">
                    <img src={meal.strMealThumb} alt="" />
                    <div className="day-meal-text">
                      <Link to={`/recipe/${meal.idMeal}`}>{mealName(meal)}</Link>
                      <ViewCount idMeal={meal.idMeal} className="views views-inline" />
                    </div>
                    <button
                      className="remove-button"
                      onClick={() => removeFromPlan(day, meal.idMeal)}
                      aria-label={t('planner.remove', { meal: meal.strMeal, day: t(day) })}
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
