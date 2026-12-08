// Creates public/arabic.json: Arabic names, ingredients, amounts and steps for every halal recipe.
// Run it again when recipes are added:   node scripts/translate-recipes.mjs
// Recipes that are already in arabic.json are skipped, so re-runs are fast.
// Machine translation uses Google Translate's free web endpoint.
import fs from 'node:fs';
import localRecipes from '../src/data/localRecipes.js';
import { isHalal } from '../src/utils/halal.js';
import { getSteps, getIngredients } from '../src/utils/recipeText.js';
import arabicNames from '../src/data/arabicNames.js';

const OUT = new URL('../public/arabic.json', import.meta.url);
const API = 'https://www.themealdb.com/api/json/v1/1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translate(lines) {
  const body = new URLSearchParams({ q: lines.join('\n') });
  for (let attempt = 1; attempt <= 6; attempt++) {
    const res = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t', {
      method: 'POST',
      body,
    });
    if (res.ok) {
      const data = await res.json();
      return data[0].map((part) => part[0]).join('').split('\n').map((l) => l.trim());
    }
    // usually 429 (too many requests): wait longer each time
    await sleep(15000 * attempt);
  }
  throw new Error('translation failed');
}

async function translateRecipe(meal) {
  const ingredients = getIngredients(meal);
  const steps = getSteps(meal);
  const lines = [meal.strMeal, ...ingredients.map((i) => i.name), ...ingredients.map((i) => i.measure || '-'), ...steps];
  let out = await translate(lines);
  if (out.length !== lines.length) {
    // the translator merged or split a line: translate each line on its own
    out = [];
    for (const line of lines) out.push((await translate([line]))[0]);
  }
  const n = ingredients.length;
  return {
    name: arabicNames[meal.idMeal] || out[0],
    ingredients: out.slice(1, 1 + n),
    measures: out.slice(1 + n, 1 + 2 * n).map((m, i) => (ingredients[i].measure ? m : '')),
    steps: out.slice(1 + 2 * n),
  };
}

const existing = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};

const pages = await Promise.all(
  'abcdefghijklmnopqrstuvwxyz'.split('').map((l) => fetch(`${API}/search.php?f=${l}`).then((r) => r.json()))
);
const meals = [...pages.flatMap((p) => p.meals || []), ...localRecipes].filter(isHalal);

let done = 0;
for (const meal of meals) {
  done++;
  if (existing[meal.idMeal]) {
    if (arabicNames[meal.idMeal]) existing[meal.idMeal].name = arabicNames[meal.idMeal];
    continue;
  }
  try {
    existing[meal.idMeal] = await translateRecipe(meal);
    console.log(`${done}/${meals.length} ${meal.strMeal} -> ${existing[meal.idMeal].name}`);
  } catch (e) {
    console.log(`${done}/${meals.length} FAILED ${meal.strMeal}: ${e.message}`);
  }
  if (done % 20 === 0) fs.writeFileSync(OUT, JSON.stringify(existing));
  await sleep(800);
}
fs.writeFileSync(OUT, JSON.stringify(existing));
console.log('Saved', Object.keys(existing).length, 'recipes to public/arabic.json');
