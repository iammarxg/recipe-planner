// Small helpers shared by all our own recipe files (localRecipes.js and src/data/regions/*.js)

// BASE_URL comes from Vite; the fallback lets the Node scripts in /scripts load these files
const BASE = import.meta.env?.BASE_URL ?? './';
export const img = (name) => `${BASE}images/${name}.jpg`;
// Used until we add a real photo for the dish
export const PLACEHOLDER = `${BASE}images/placeholder.svg`;

// Turns a list like [['Rice', '2 cups'], ...] into strIngredient1 / strMeasure1 fields
export function withIngredients(recipe, ingredients) {
  const meal = { ...recipe };
  ingredients.forEach(([name, measure], index) => {
    meal[`strIngredient${index + 1}`] = name;
    meal[`strMeasure${index + 1}`] = measure;
  });
  return meal;
}
