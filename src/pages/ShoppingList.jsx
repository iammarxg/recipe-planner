import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { getMealById, getIngredients } from '../api/mealdb';
import { useAuth } from '../contexts/AuthContext';
import { usePlanner, DAYS } from '../contexts/PlannerContext';
import Message from '../components/Message';
import { useLanguage } from '../contexts/LanguageContext';

// Reads the ticked items from localStorage (returns an empty list if anything goes wrong)
function loadTicks(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

// Protected page: a grocery list built from the ingredients of every planned meal
export default function ShoppingList() {
  const { user } = useAuth();
  const { plan } = usePlanner();
  const { t, mealName, arabicRecipe } = useLanguage();

  const storageKey = `recipe-planner-shopping-${user.uid}`;

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ticked, setTicked] = useState(() => loadTicks(storageKey));

  // Count how many times each recipe is planned in the week.
  // We turn it into a string so the effect below only runs again when the plan really changes.
  const counts = {};
  DAYS.forEach((day) => {
    plan[day].forEach((meal) => {
      counts[meal.idMeal] = (counts[meal.idMeal] || 0) + 1;
    });
  });
  const plannedIds = Object.keys(counts).join(',');

  useEffect(() => {
    async function fetchMeals() {
      setLoading(true);
      setError('');
      try {
        const ids = plannedIds ? plannedIds.split(',') : [];
        // Load all recipes at the same time instead of one after another
        const results = await Promise.all(ids.map((id) => getMealById(id)));
        setMeals(results.filter((meal) => meal !== null)); // skip missing recipes
      } catch {
        setError('shopping.error');
      } finally {
        setLoading(false);
      }
    }
    fetchMeals();
  }, [plannedIds]);

  // Group the ingredients by name, so "Onion" and " onion" become one item
  const groups = {};
  meals.forEach((meal) => {
    const times = counts[meal.idMeal] || 1;
    const recipe = times > 1 ? t('shopping.times', { meal: mealName(meal), count: times }) : mealName(meal);
    const arabic = arabicRecipe(meal);
    getIngredients(meal).forEach((item, index) => {
      const key = item.name.trim().toLowerCase();
      if (!key) return;
      if (!groups[key]) {
        // Group by the English name, but show the Arabic one in Arabic mode
        groups[key] = { key, name: (arabic?.ingredients[index] || item.name).trim(), amounts: [] };
      }
      const measure = arabic ? arabic.measures[index] ?? item.measure : item.measure;
      groups[key].amounts.push({ measure: measure.trim(), recipe });
    });
  });
  const items = Object.values(groups).sort((a, b) => a.name.localeCompare(b.name));

  const boughtCount = items.filter((item) => ticked.includes(item.key)).length;

  function saveTicks(newTicked) {
    setTicked(newTicked);
    try {
      localStorage.setItem(storageKey, JSON.stringify(newTicked));
    } catch {
      // ignore: the ticks just won't be remembered after a refresh
    }
  }

  function toggleItem(key) {
    if (ticked.includes(key)) {
      saveTicks(ticked.filter((k) => k !== key));
    } else {
      saveTicks([...ticked, key]);
    }
  }

  if (!plannedIds) {
    return (
      <>
        <h1>{t('shopping.title')}</h1>
        <Message>
          {t('shopping.empty')} <Link to="/planner">{t('shopping.goToPlanner')}</Link>
        </Message>
      </>
    );
  }

  return (
    <>
      <div className="section-header">
        <div>
          <h1>{t('shopping.title')}</h1>
          {!loading && !error && (
            <p className="muted">
              {t('shopping.progress', { count: boughtCount, total: items.length })}
            </p>
          )}
        </div>
        {!loading && !error && items.length > 0 && (
          <div className="shopping-actions">
            <button className="btn btn-outline" onClick={() => saveTicks([])}>
              {t('shopping.clearTicks')}
            </button>
            <button className="btn" onClick={() => window.print()}>
              {t('shopping.print')}
            </button>
          </div>
        )}
      </div>

      {loading && <Message>{t('shopping.loading')}</Message>}
      {error && <Message type="error">{t(error)}</Message>}

      {!loading && !error && items.length === 0 && <Message>{t('shopping.noIngredients')}</Message>}

      {!loading && !error && items.length > 0 && (
        <ul className="shopping-list">
          {items.map((item) => {
            const id = `shop-${item.key.replace(/\s+/g, '-')}`;
            const done = ticked.includes(item.key);
            return (
              <li key={item.key} className={done ? 'shopping-item done' : 'shopping-item'}>
                <input
                  type="checkbox"
                  id={id}
                  checked={done}
                  onChange={() => toggleItem(item.key)}
                />
                <label htmlFor={id}>
                  <strong>{item.name}</strong>
                  <span className="shopping-amounts">
                    {item.amounts
                      .map((a) => (a.measure ? `${a.measure} (${a.recipe})` : `(${a.recipe})`))
                      .join(t('shopping.separator'))}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
