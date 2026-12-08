// Creates public/recipes.json: a saved copy of every halal TheMealDB recipe and the category list.
// The website loads this one file instead of making 27 requests to TheMealDB, so it is faster
// and still works if TheMealDB is down.
// It runs automatically before every deploy ("predeploy" in package.json), and can be run by hand:
//   node scripts/cache-recipes.mjs
import fs from 'node:fs';
import { isHalal } from '../src/utils/halal.js';

const OUT = new URL('../public/recipes.json', import.meta.url);
const API = 'https://www.themealdb.com/api/json/v1/1';
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} failed with status ${response.status}`);
  return response.json();
}

// Drop empty fields (strIngredient17: "", strSource: null ...) to make the file smaller
function compact(meal) {
  return Object.fromEntries(Object.entries(meal).filter(([, value]) => value !== null && value !== ''));
}

const pages = await Promise.all(LETTERS.map((letter) => getJson(`${API}/search.php?f=${letter}`)));
const meals = pages
  .flatMap((page) => page.meals || [])
  .filter(isHalal)
  .map(compact);

const { categories } = await getJson(`${API}/categories.php`);

// Safety check: never replace a good file with an empty one if the API had a bad day
if (meals.length < 500) {
  throw new Error(`Only ${meals.length} recipes downloaded, keeping the old recipes.json`);
}

const data = {
  updated: new Date().toISOString(),
  categories: categories.filter((c) => c.strCategory !== 'Pork'),
  meals,
};
fs.writeFileSync(OUT, JSON.stringify(data));
console.log(`Saved ${meals.length} recipes and ${data.categories.length} categories to public/recipes.json`);
