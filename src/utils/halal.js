// Halal filter: hides any recipe that is in the "Pork" category or uses
// pork products, alcohol or gelatine (which is usually made from pork).

const HARAM_WORDS = [
  // Pork products
  'pork', 'bacon', 'ham', 'lard', 'lardon', 'prosciutto', 'pancetta', 'chorizo',
  'salami', 'pepperoni', 'sausage', 'black pudding', 'gelatin', 'gelatine',
  // Alcohol
  'wine', 'beer', 'stout', 'cider', 'rum', 'brandy', 'sherry', 'sake', 'mirin',
  'grand marnier', 'liqueur', 'vodka', 'whisky', 'bourbon', 'cognac',
  // Usually made with alcohol
  'christmas pudding',
];

// \b = word boundary, so "ham" matches "Smoked Ham" but not "Hamra" or "Graham"
const haramPattern = new RegExp(`\\b(${HARAM_WORDS.join('|')})s?\\b`, 'i');

function isHaramIngredient(ingredient) {
  const text = ingredient.toLowerCase();
  // Vinegar (e.g. "red wine vinegar") and turkey ham are halal
  if (text.includes('vinegar') || text.includes('turkey ham')) {
    return false;
  }
  return haramPattern.test(text);
}

export function isHalal(meal) {
  if (meal.strCategory === 'Pork') {
    return false;
  }
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    if (ingredient && isHaramIngredient(ingredient)) {
      return false;
    }
  }
  return true;
}
