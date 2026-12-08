import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function emptyPlan() {
  const plan = {};
  DAYS.forEach((day) => {
    plan[day] = [];
  });
  return plan;
}

const PlannerContext = createContext();

export const usePlanner = () => useContext(PlannerContext);

// Stores each user's favorites and weekly meal plan in localStorage.
// The data is saved under the user's Firebase uid, so every account has its own data.
export function PlannerProvider({ children }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [plan, setPlan] = useState(emptyPlan());

  const storageKey = user ? `recipe-planner-${user.uid}` : null;

  // Load the saved data when the user changes (login / logout)
  useEffect(() => {
    if (!storageKey) {
      setFavorites([]);
      setPlan(emptyPlan());
      return;
    }
    const saved = JSON.parse(localStorage.getItem(storageKey));
    setFavorites(saved ? saved.favorites : []);
    setPlan(saved ? saved.plan : emptyPlan());
  }, [storageKey]);

  function save(newFavorites, newPlan) {
    setFavorites(newFavorites);
    setPlan(newPlan);
    if (storageKey) {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ favorites: newFavorites, plan: newPlan })
      );
    }
  }

  // We only keep the fields we need to show a recipe card
  function shortMeal(meal) {
    return { idMeal: meal.idMeal, strMeal: meal.strMeal, strMealThumb: meal.strMealThumb };
  }

  function isFavorite(id) {
    return favorites.some((meal) => meal.idMeal === id);
  }

  function toggleFavorite(meal) {
    if (isFavorite(meal.idMeal)) {
      save(favorites.filter((m) => m.idMeal !== meal.idMeal), plan);
    } else {
      save([...favorites, shortMeal(meal)], plan);
    }
  }

  function addToPlan(day, meal) {
    if (plan[day].some((m) => m.idMeal === meal.idMeal)) {
      return false; // already planned for this day
    }
    save(favorites, { ...plan, [day]: [...plan[day], shortMeal(meal)] });
    return true;
  }

  function removeFromPlan(day, id) {
    save(favorites, { ...plan, [day]: plan[day].filter((m) => m.idMeal !== id) });
  }

  function clearPlan() {
    save(favorites, emptyPlan());
  }

  const value = {
    favorites,
    plan,
    isFavorite,
    toggleFavorite,
    addToPlan,
    removeFromPlan,
    clearPlan,
  };

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>;
}
