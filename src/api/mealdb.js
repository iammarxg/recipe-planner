import { isHalal } from '../utils/halal';
import localRecipes from '../data/localRecipes';
import { fixCuisine } from '../data/cuisineFixes';
import { getIngredients } from '../utils/recipeText';
import arabicNames from '../data/arabicNames';
import translations from '../i18n/translations';

// Re-exported so pages can keep importing them from here
export { getIngredients, getSteps } from '../utils/recipeText';

// TheMealDB is a free recipe API. The test key "1" needs no sign up.
// Docs: https://www.themealdb.com/api.php
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Cuisines from the Arab and Muslim world, shown as "Browse by cuisine"
export const HALAL_CUISINES = [
  'Saudi Arabian',
  'Egyptian',
  'Yemeni',
  'Emirati',
  'Kuwaiti',
  'Qatari',
  'Omani',
  'Bahraini',
  'Iraqi',
  'Sudanese',
  'Libyan',
  'Afghan',
  'Turkish',
  'Algerian',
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
// So we work with the full list of recipes and search it ourselves.
//
// Where the recipes come from:
// 1. public/recipes.json: a saved copy of every halal TheMealDB recipe, made by
//    scripts/cache-recipes.mjs before every deploy. One small request, and works even if the API is down.
// 2. TheMealDB itself (26 requests, one per letter), in the background after the saved copy has loaded.
//    Any recipe added to the API since the last deploy is added to the list straight away.
//    If the saved copy can't be loaded, this live list is used instead.
// Our own Arabic recipes are added, non-halal ones removed, and the result is kept in
// "allMealsPromise" so everything is only downloaded once per visit.
const CACHE_URL = `${import.meta.env.BASE_URL}recipes.json`;
let allMealsPromise = null;
let cachedCategories = null;

function prepareMeals(apiMeals) {
  return [...apiMeals.map(fixCuisine), ...localRecipes]
    .filter(isHalal)
    .sort((a, b) => a.strMeal.localeCompare(b.strMeal));
}

async function fetchLiveMeals() {
  const pages = await Promise.all(LETTERS.map((letter) => getJson(`${BASE_URL}/search.php?f=${letter}`)));
  return pages.flatMap((page) => page.meals || []);
}

// Adds recipes that are on TheMealDB but not yet in our saved copy
async function addNewRecipes(meals) {
  try {
    const known = new Set(meals.map((meal) => meal.idMeal));
    const newMeals = prepareMeals(await fetchLiveMeals()).filter((meal) => !known.has(meal.idMeal));
    if (newMeals.length > 0) {
      meals.push(...newMeals);
      meals.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
    }
  } catch {
    // ignore: the saved copy is still there
  }
}

export function getAllMeals() {
  if (!allMealsPromise) {
    allMealsPromise = getJson(CACHE_URL)
      .then((data) => {
        cachedCategories = data.categories;
        const meals = prepareMeals(data.meals);
        addNewRecipes(meals); // not awaited: runs in the background
        return meals;
      })
      .catch(() => fetchLiveMeals().then(prepareMeals)) // no saved copy: use the API directly
      .catch((error) => {
        allMealsPromise = null; // allow trying again next time
        throw error;
      });
  }
  return allMealsPromise;
}

// Arabic recipe text (names, ingredients, steps) lives in public/arabic.json.
// It is big, so it is only downloaded once, the first time it is needed.
let arabicPromise = null;
export function loadArabicRecipes() {
  if (!arabicPromise) {
    arabicPromise = fetch(`${import.meta.env.BASE_URL}arabic.json`)
      .then((res) => (res.ok ? res.json() : {}))
      .catch(() => {
        arabicPromise = null;
        return {};
      });
  }
  return arabicPromise;
}

// Arabic can be written in several ways ("كبسة" / "كبسه", "أرز" / "ارز"),
// so both the search text and the recipe text are simplified the same way before comparing.
function normalizeArabic(text) {
  return text
    .replace(/[\u064B-\u0652\u0640]/g, '') // remove tashkeel (harakat) and tatweel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function isArabic(text) {
  return /[\u0600-\u06FF]/.test(text);
}

// Arabic search: same order as the English search (name, then category/cuisine, then ingredient)
async function searchMealsArabic(meals, text) {
  const arabic = await loadArabicRecipes();
  const query = normalizeArabic(text);

  // English category/cuisine names whose Arabic name matches, e.g. "مصرية" -> "Egyptian"
  const groups = Object.entries(translations.ar)
    .filter(([, value]) => {
      const name = normalizeArabic(value);
      return name === query || (query.startsWith(name) && query.length - name.length <= 2);
    })
    .map(([key]) => key);

  const byName = [];
  const byGroup = [];
  const byIngredient = [];
  meals.forEach((meal) => {
    const ar = arabic[meal.idMeal];
    const name = normalizeArabic(ar?.name || arabicNames[meal.idMeal] || '');
    if (name.includes(query)) {
      byName.push(meal);
    } else if (groups.includes(meal.strCategory) || groups.includes(meal.strArea)) {
      byGroup.push(meal);
    } else if (ar?.ingredients.some((item) => normalizeArabic(item).includes(query))) {
      byIngredient.push(meal);
    }
  });
  return [...byName, ...byGroup, ...byIngredient];
}

// "pastas" -> "pasta", so plural searches still match categories
function singular(word) {
  return word.endsWith('s') ? word.slice(0, -1) : word;
}

// Searches recipe names, categories, cuisines and ingredients.
// Recipes whose name matches come first, then category/cuisine, then ingredient matches.
export async function searchMeals(text) {
  const meals = await getAllMeals();
  if (isArabic(text)) {
    return searchMealsArabic(meals, text);
  }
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
  await getAllMeals().catch(() => {});
  if (cachedCategories) return cachedCategories;
  const data = await getJson(`${BASE_URL}/categories.php`);
  return (data.categories || []).filter((c) => c.strCategory !== 'Pork');
}

// Returns null if the recipe does not exist or is not halal
export async function getMealById(id) {
  // Look in our recipe list first (no extra request), then ask the API
  const meals = await getAllMeals().catch(() => []);
  const knownMeal = meals.find((meal) => meal.idMeal === id);
  if (knownMeal) {
    return knownMeal;
  }
  const data = await getJson(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  const meal = data.meals ? fixCuisine(data.meals[0]) : null;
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
