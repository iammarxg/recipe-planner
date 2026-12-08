// TheMealDB is a free recipe API. The test key "1" needs no sign up.
// Docs: https://www.themealdb.com/api.php
const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export async function searchMealsByName(name) {
  const data = await getJson(`${BASE_URL}/search.php?s=${encodeURIComponent(name)}`);
  return data.meals || []; // the API returns null when nothing is found
}

export async function getMealsByCategory(category) {
  const data = await getJson(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals || [];
}

export async function getCategories() {
  const data = await getJson(`${BASE_URL}/categories.php`);
  return data.categories || [];
}

export async function getMealById(id) {
  const data = await getJson(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals ? data.meals[0] : null;
}

export async function getRandomMeal() {
  const data = await getJson(`${BASE_URL}/random.php`);
  return data.meals[0];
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
