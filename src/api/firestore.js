// Everything we save in Firebase Firestore:
//   users/{uid}       -> { nationality, favoriteCuisine }  (only the user can read/write it)
//   stats/meals       -> { counts: { [idMeal]: number } }   (how many times each dish was opened)
//   stats/cuisines    -> { counts: { [cuisine]: number } }  (how many times each cuisine was clicked)
// If Firestore is not reachable the site keeps working: profiles fall back to localStorage
// and view counts are simply not shown.
import { doc, getDoc, setDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';

// ---------- User profile ----------

const profileKey = (uid) => `recipe-planner-profile-${uid}`;

export async function saveProfile(uid, profile) {
  try {
    localStorage.setItem(profileKey(uid), JSON.stringify(profile));
  } catch {
    // ignore
  }
  await setDoc(doc(db, 'users', uid), profile, { merge: true }).catch(() => {});
}

export async function getProfile(uid) {
  try {
    const snapshot = await getDoc(doc(db, 'users', uid));
    if (snapshot.exists()) return snapshot.data();
  } catch {
    // Firestore not available: use the copy saved in this browser
  }
  try {
    return JSON.parse(localStorage.getItem(profileKey(uid))) || null;
  } catch {
    return null;
  }
}

// ---------- View counts ----------

const statsDoc = (name) => doc(db, 'stats', name);

// Reads all counts of one stats document (e.g. 'meals'), or {} if it fails
async function readCounts(name) {
  try {
    const snapshot = await getDoc(statsDoc(name));
    return snapshot.exists() ? snapshot.data().counts || {} : {};
  } catch {
    return {};
  }
}

// Adds 1 to one counter. setDoc + merge + increment() works even the very first time,
// and increment() is done by the server, so two visitors at the same time are both counted.
function addOne(name, key) {
  return setDoc(statsDoc(name), { counts: { [key]: increment(1) } }, { merge: true });
}

// Dish views: loaded once per visit and shared by every recipe card
let mealCountsPromise = null;
export function getMealViews() {
  if (!mealCountsPromise) mealCountsPromise = readCounts('meals');
  return mealCountsPromise;
}

export async function addMealView(idMeal) {
  const counts = await getMealViews();
  counts[idMeal] = (counts[idMeal] || 0) + 1; // update our copy straight away
  await addOne('meals', idMeal).catch(() => {});
}

// Cuisine views: adds a view and returns the new total (null if Firestore is not available)
export async function addCuisineView(cuisine) {
  try {
    await addOne('cuisines', cuisine);
    const counts = await readCounts('cuisines');
    return counts[cuisine] ?? null;
  } catch {
    return null;
  }
}
