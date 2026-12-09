import { useState, useEffect } from 'react';
import { getMealViews } from '../api/firestore';

// Returns how many times a dish has been opened (0 until the counts have loaded)
export default function useMealViews(idMeal) {
  const [views, setViews] = useState(0);

  useEffect(() => {
    let ignore = false;
    getMealViews().then((counts) => {
      if (!ignore) setViews(counts[idMeal] || 0);
    });
    return () => {
      ignore = true;
    };
  }, [idMeal]);

  return views;
}
