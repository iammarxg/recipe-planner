import { useState, useEffect, useRef } from 'react';
import { addMealView } from '../api/firestore';
import { Link, useParams, useNavigate } from 'react-router';
import { getMealById, getIngredients, getSteps } from '../api/mealdb';
import { useAuth } from '../contexts/AuthContext';
import { usePlanner, DAYS } from '../contexts/PlannerContext';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, arabicRecipe, mealName } = useLanguage();
  const { isFavorite, toggleFavorite, addToPlan } = usePlanner();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [day, setDay] = useState(DAYS[0]);
  const [planMessage, setPlanMessage] = useState('');

  // Count one view each time a dish is opened (the ref stops React's development
  // double-run from counting twice)
  const countedId = useRef(null);
  useEffect(() => {
    if (countedId.current !== id) {
      countedId.current = id;
      addMealView(id);
    }
  }, [id]);

  useEffect(() => {
    async function fetchMeal() {
      setLoading(true);
      setError('');
      try {
        const data = await getMealById(id);
        if (data) {
          setMeal(data);
        } else {
          setError('details.notAvailable');
        }
      } catch {
        setError('details.loadError');
      } finally {
        setLoading(false);
      }
    }
    fetchMeal();
  }, [id]);

  function handleAddToPlan(e) {
    e.preventDefault();
    const added = addToPlan(day, meal);
    setPlanMessage(t(added ? 'details.added' : 'details.alreadyPlanned', { day: t(day) }));
  }

  if (loading) return <Message>{t('details.loading')}</Message>;
  if (error) {
    return (
      <>
        <Message type="error">{t(error)}</Message>
        <button className="btn" onClick={() => navigate(-1)}>{t('details.goBack')}</button>
      </>
    );
  }

  // In Arabic mode use the translated text when we have it (same order as the English lists)
  const arabic = arabicRecipe(meal);
  const ingredients = getIngredients(meal).map((item, index) =>
    arabic ? { name: arabic.ingredients[index] || item.name, measure: arabic.measures[index] ?? item.measure } : item
  );
  const steps = arabic?.steps?.length ? arabic.steps : getSteps(meal);
  const name = mealName(meal);
  const favorite = isFavorite(meal.idMeal);

  return (
    <article className="details">
      <button className="link-button" onClick={() => navigate(-1)}>{t('details.back')}</button>

      <div className="details-top">
        <img src={meal.strMealThumb} alt={name} className="details-image" />

        <div>
          <h1>{name}</h1>
          <p className="tags">
            <span className="tag">{t(meal.strCategory)}</span>
            {meal.strArea && <span className="tag">{t(meal.strArea)}</span>}
          </p>

          {user ? (
            <div className="details-actions">
              <button
                className={favorite ? 'btn btn-outline' : 'btn'}
                onClick={() => toggleFavorite(meal)}
                aria-pressed={favorite}
              >
                {favorite ? t('details.removeFavorite') : t('details.addFavorite')}
              </button>

              <form className="plan-form" onSubmit={handleAddToPlan}>
                <label htmlFor="day-select">{t('details.addToPlan')}</label>
                <select
                  id="day-select"
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value);
                    setPlanMessage('');
                  }}
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>{t(d)}</option>
                  ))}
                </select>
                <button type="submit" className="btn btn-outline">{t('details.add')}</button>
              </form>
              {planMessage && <Message type="success">{planMessage}</Message>}
            </div>
          ) : (
            <Message>
              <Link to="/login" state={{ from: `/recipe/${meal.idMeal}` }}>{t('details.loginLink')}</Link>{' '}
              {t('details.loginText')}
            </Message>
          )}

          {meal.strYoutube && (
            <p>
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                {t('details.video')}
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="details-body">
        <section aria-labelledby="ingredients-title">
          <h2 id="ingredients-title">{t('details.ingredients')}</h2>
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
          <h2 id="steps-title">{t('details.instructions')}</h2>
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
