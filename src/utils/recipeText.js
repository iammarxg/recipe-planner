// Helpers that turn TheMealDB recipe fields into simple lists.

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
