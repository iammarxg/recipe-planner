import { isHalal } from '../utils/halal';
import localRecipes from '../data/localRecipes';

// TheMealDB is a free recipe API. The test key "1" needs no sign up.
// Docs: https://www.themealdb.com/api.php
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Cuisines from the Arab and Muslim world, shown as "Browse by cuisine"
export const HALAL_CUISINES = [
  'Saudi Arabian',
  'Turkish',
  'Algerian',
  'Egyptian',
  'Tunisian',
  'Moroccan',
  'Syrian',
  'Lebanese',
  'Palestinian',
  'Jordanian',
  'Malaysian',
];

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

// The API's own search only looks at recipe names (searching "pasta" finds 1 recipe),
// and its category lists don't include ingredients, so we can't check them for pork or alcohol.
// So we download every recipe once (one request per letter, all at the same time),
// add our own Arabic recipes, keep only the halal ones, and search them ourselves.
// The result is saved in "allMealsPromise" so it is only downloaded once.
let allMealsPromise = null;

export function getAllMeals() {
  if (!allMealsPromise) {
    allMealsPromise = Promise.all(
      LETTERS.map((letter) => getJson(`${BASE_URL}/search.php?f=${letter}`))
    )
      .then((pages) => {
        const apiMeals = pages.flatMap((page) => page.meals || []);
        return [...apiMeals, ...localRecipes]
          .filter(isHalal)
          .sort((a, b) => a.strMeal.localeCompare(b.strMeal));
      })
      .catch((error) => {
        allMealsPromise = null; // allow trying again next time
        throw error;
      });
  }
  return allMealsPromise;
}

// "pastas" -> "pasta", so plural searches still match categories
function singular(word) {
  return word.endsWith('s') ? word.slice(0, -1) : word;
}

// Searches recipe names, categories, cuisines and ingredients.
// Recipes whose name matches come first, then category/cuisine, then ingredient matches.
export async function searchMeals(text) {
  const meals = await getAllMeals();
  const query = text.trim().toLowerCase();
  const querySingular = singular(query);

  const byName = [];
  const byGroup = [];
  const byIngredient = [];

  meals.forEach((meal) => {
    // Some API recipes have no cuisine (strArea is null), so we use '' instead
    const category = (meal.strCategory || '').toLowerCase();
    const area = (meal.strArea || '').toLowerCase();

    if (meal.strMeal.toLowerCase().includes(query)) {
      byName.push(meal);
    } else if (singular(category) === querySingular || (area && singular(area) === querySingular)) {
      byGroup.push(meal);
    } else if (getIngredients(meal).some((item) => item.name.toLowerCase().includes(query))) {
      byIngredient.push(meal);
    }
  });

  return [...byName, ...byGroup, ...byIngredient];
}

export async function getMealsByCategory(category) {
  const meals = await getAllMeals();
  return meals.filter((meal) => meal.strCategory === category);
}

export async function getMealsByCuisine(cuisine) {
  const meals = await getAllMeals();
  return meals.filter((meal) => meal.strArea === cuisine);
}

export async function getCategories() {
  const data = await getJson(`${BASE_URL}/categories.php`);
  return (data.categories || []).filter((c) => c.strCategory !== 'Pork');
}

// Returns null if the recipe does not exist or is not halal
export async function getMealById(id) {
  const localMeal = localRecipes.find((meal) => meal.idMeal === id);
  if (localMeal) {
    return localMeal;
  }
  const data = await getJson(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  const meal = data.meals ? data.meals[0] : null;
  return meal && isHalal(meal) ? meal : null;
}

// Picks "count" random recipes from a list
export function pickRandom(meals, count) {
  const copy = [...meals];
  const picked = [];
  while (picked.length < count && copy.length > 0) {
    const index = Math.floor(Math.random() * copy.length);
    picked.push(copy.splice(index, 1)[0]);
  }
  return picked;
}

export async function getRandomMeal() {
  const meals = await getAllMeals();
  return pickRandom(meals, 1)[0];
}

// Splits the instructions into steps. Some recipes already number their steps
// ("1.", "Step 1", "STEP 2 -", or a line with only "3"), and we show our own
// numbered list, so we remove those numbers to avoid "1. 1".
export function getSteps(meal) {
  const numberOnly = /^(step\s*)?\d+\s*[.):\-–]?$/i;
  const numberPrefix = /^(step\s*\d+|\d+)\s*([.):\-–]\s*|\s+)/i;

  return (meal.strInstructions || '')
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^[▢•*-]\s*/, ''))
    .filter((line) => line !== '' && !numberOnly.test(line))
    .map((line) => line.replace(numberPrefix, ''));
}

// The API stores ingredients as strIngredient1..20 and strMeasure1..20.
// This turns them into a simple array: [{ name, measure }, ...]
export function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (name && name.trim() !== '') {
      ingredients.push({ name: name.trim(), measure: measure ? measure.trim() : '' });
    }
  }
  return ingredients;
}
