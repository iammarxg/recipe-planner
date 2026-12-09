# Recipe Planner: Project Report

**Course:** CPIT-405 Internet Applications
**Team members:** Abdulaziz Alharbi (2336488), Abdullah Zaylaee (2339737), Ammar Alghamdi (2335805)
**Instructor:** Dr. Reda
**Date:** December 2026
**GitHub repository:** https://github.com/iammarxg/recipe-planner
**Live website:** https://recipes.jeddah.dev/

---

## 1. Introduction

Deciding what to cook every day takes time and effort. Students who live alone and busy
families often search several websites, forget the recipes they liked, and do not plan their
meals ahead. As a result, they waste time and often choose less healthy fast food.

Recipe Planner is a single-page web application built with React. It helps users find recipes,
save the ones they like, and organize them into a weekly meal plan. The application uses
Firebase for user accounts and TheMealDB, a free public API, for recipe data.

## 2. Objectives

1. Let users search recipes by name and browse them by category.
2. Show complete recipe information: photo, ingredients, amounts and instructions.
3. Let users create an account and log in securely.
4. Let logged-in users save favorite recipes.
5. Let logged-in users plan their meals for each day of the week.
6. Build a responsive and accessible interface that works on phones and computers.

## 3. Target Users

- **University students** who cook for themselves and need quick ideas.
- **Families** who want to plan the week's meals in advance.

## 4. Features

| Feature | Description |
| --- | --- |
| Sign up / Log in / Log out | Email and password accounts with Firebase Authentication. |
| Protected routes | Favorites and Meal Planner pages are only for logged-in users. Guests are redirected to the login page and returned to the page they wanted after logging in. |
| Recipe search | Search by name, category, cuisine or ingredient with input validation (e.g. "pasta" returns the whole Pasta category). |
| Halal only | Recipes containing pork, alcohol, gelatin and similar ingredients are filtered out, so every recipe shown is halal. |
| Arabic & Middle Eastern recipes | Over 40 extra Saudi, Egyptian, Levantine and other regional dishes (kabsa, mandi, margoog, mahshi, mansaf...) added to the API's recipes, with every cuisine matched to its country. |
| Arabic language | A button switches the whole site to Arabic with a right-to-left layout, including recipe names, ingredients and steps. |
| Cuisine browsing | Cuisine buttons (Saudi, Egyptian, Lebanese...) next to the category buttons. |
| Arabic search | Search in Arabic by name, category, cuisine or ingredient; different spellings (ة/ه, أ/ا, ى/ي) and tashkeel are ignored. |
| Profile at sign up | Nationality and favorite cuisine are asked at sign up (validated selects) and saved in Firestore; the favorite cuisine is shown after login. |
| View counts | Opening a dish adds a view (shown on recipe cards); clicking a cuisine adds a view and shows its total. Counts are shared through Firestore using `increment()`. |
| Shopping list | Combines the ingredients of every planned meal into one checklist that can be ticked off and printed. |
| Category browsing | Category buttons loaded from the API. |
| Recipe details | Photo, tags, ingredient list, numbered instructions and YouTube link. |
| Random recipe idea | The home page shows a random recipe with a "Show another" button. |
| Favorites | Add or remove recipes from a personal favorites list. |
| Weekly meal planner | Add recipes to any day, remove them, or clear the week. Duplicate recipes on the same day are prevented. |
| Keyboard shortcuts | `/` moves focus to the search box; `Escape` clears it. |
| Responsive design | Layout adapts to desktop, tablet and phone screens, with a mobile menu. |

## 5. Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 (JSX) | Page structure with semantic elements |
| CSS3 | Styling, Flexbox, Grid and media queries |
| JavaScript (ES6+) | Application logic, `async/await`, `fetch` |
| React 19 | Component-based user interface |
| Vite | Development server and build tool |
| React Router 7 | Client-side routing and navigation |
| Firebase Authentication | User registration and login |
| TheMealDB API | Recipe data |
| GitHub & GitHub Pages | Version control and hosting |

## 6. System Design

### 6.1 Architecture

The application runs fully in the browser. React renders the interface, React Router selects
the page based on the URL, Firebase handles accounts, and TheMealDB provides recipe data.

```
             ┌───────────────────────────── Browser ─────────────────────────────┐
             │  React App                                                        │
 User  ───>  │   Navbar ─ Routes ─ Pages ─ Components                             │
             │      │          │                                                 │
             │  AuthContext  PlannerContext ──> localStorage (favorites, plan)   │
             └──────┼──────────────────┼─────────────────────────────────────────┘
                    │                  │ fetch()
                    ▼                  ▼
          Firebase Authentication   TheMealDB API
```

### 6.2 Pages and Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/search` | Search | Public |
| `/recipe/:id` | Recipe Details | Public |
| `/login` | Log in | Public |
| `/signup` | Sign up | Public |
| `/favorites` | Favorites | Protected |
| `/planner` | Meal Planner | Protected |
| `/shopping-list` | Shopping List | Protected |
| `*` | Not Found (404) | Public |

### 6.3 Component Structure

```
App
├── AuthProvider
│   └── PlannerProvider
│       ├── Navbar
│       ├── Routes
│       │   ├── Home ─────────── SearchBar, RecipeCard, Message
│       │   ├── Search ───────── SearchBar, RecipeGrid > RecipeCard, Message
│       │   ├── RecipeDetails ── Message
│       │   ├── Login / Signup ─ FormField, Message
│       │   ├── ProtectedRoute > Favorites ─ RecipeCard
│       │   ├── ProtectedRoute > Planner
│       │   └── NotFound
│       └── Footer
```

**Reusable components:** `RecipeCard` is used on four pages. It receives a `meal` prop and an
optional `children` prop so each page can add its own buttons (for example, "Remove" on the
Favorites page). `FormField` is used for every input in the Login and Sign-up forms. `Message`
shows loading, error and success messages everywhere in the app.

### 6.4 Props

Data flows from parent to child components through props. Examples:

- `RecipeCard` receives `meal` (recipe data) and `children` (extra buttons).
- `SearchBar` receives `initialValue` and an `onSearch` callback function, so the Home page
  can navigate to the search page while the Search page updates the URL.
- `FormField` receives `id`, `label`, `type`, `value`, `onChange`, `error` and `hint`.

### 6.5 State Management

- **Local state (`useState`)** stores form inputs, validation errors, API results, loading
  flags and error messages inside each component.
- **Side effects (`useEffect`)** fetch data when a page opens or when its parameters change,
  for example when the recipe `id` in the URL changes.
- **Shared state (Context API)**:
  - `AuthContext` stores the current user and provides `signup`, `login` and `logout`.
    It listens to Firebase with `onAuthStateChanged`, so the user stays logged in after a refresh.
  - `PlannerContext` stores the favorites list and the weekly plan. The data is saved in
    `localStorage` under the user's Firebase ID, so each account has its own data.
- **URL state (`useSearchParams`)** keeps the search text and category in the URL, so the
  Back button and refresh keep the results.

## 7. API Integration

We used **TheMealDB** (`https://www.themealdb.com/api/json/v1/1`). It is free and does not need
an API key. All requests are in one file, `src/api/mealdb.js`.

| Endpoint | Used for |
| --- | --- |
| `public/recipes.json` (our saved copy) | All 600+ halal recipes and the category list in one file, loaded first |
| `search.php?f=LETTER` | Background check (a to z) for recipes added to TheMealDB since the last deploy; also the backup if the saved copy fails |
| `search.php?s=NAME` | Search recipes by name |
| `categories.php` | List of categories |
| `filter.php?c=CATEGORY` | Recipes in a category |
| `lookup.php?i=ID` | Full recipe details |
| `random.php` | Random recipe on the home page |

**Saved copy of the recipes:** `scripts/cache-recipes.mjs` downloads every recipe from
TheMealDB, removes the non-halal ones and saves them to `public/recipes.json`. It runs
automatically before every deploy (`predeploy`), so each deploy ships the newest recipes. When the
site opens it loads this one file (fast, and works even when TheMealDB is down) and then asks
TheMealDB in the background for any newer recipes, adding them straight away.

**Error handling:**

- Every request checks `response.ok` and throws an error if the request failed.
- Pages use `try / catch / finally` to show a friendly error message and to stop the loading
  indicator.
- When the API finds nothing it returns `null`; our code converts this to an empty list and
  shows a "No recipes found" message.
- The Search page ignores old responses if the user searches again quickly, so results never
  appear in the wrong order.

## 8. Authentication and Protected Routes

Authentication uses **Firebase Authentication** with the email/password method, following the
pattern taught in the course:

1. `firebase.js` initializes Firebase and exports `auth`.
2. `AuthContext` wraps the whole app and provides the current `user`.
3. `ProtectedRoute` checks the user. If there is no user, it redirects to `/login` using
   `<Navigate>` and remembers the requested page.
4. After a successful login, the user is sent back to the page they wanted.
5. The navigation bar shows different links for guests and logged-in users.

## 9. User Interface and Design

- **Layout:** a sticky navigation bar, main content area and footer on every page.
- **Responsive design:** CSS Grid with `auto-fill` makes recipe cards fill the available width.
  Below 800px, two-column layouts become one column and the navigation becomes a menu button.
- **Feedback:** buttons change colour on hover and shrink slightly when clicked. Cards lift on
  hover. Loading, error and success messages use different colours.
- **Colours:** a warm orange theme that fits the food topic, with good text contrast.

## 10. Form Validation and User Events

**Validation (client side):**

| Form | Rules |
| --- | --- |
| Search | At least 2 characters; English letters only |
| Sign up | Valid email format; password at least 6 characters with a letter and a number; passwords must match |
| Log in | Email format; password required |

Errors appear under each field. Firebase errors (for example "email already in use" or "wrong
password") are converted into clear messages.

**Mouse events:** `onClick` for buttons, category chips, favorites, removing meals and the
mobile menu; CSS hover effects on cards and buttons.

**Keyboard events:** `onKeyDown` clears the search box with `Escape`; a `keydown` listener on
the document focuses the search box when `/` is pressed; all forms can be submitted with `Enter`.

## 11. Accessibility

- Semantic HTML elements: `header`, `nav`, `main`, `section`, `article`, `footer`, `ul`, `ol`.
- Every recipe image has `alt` text with the recipe name.
- Every input has a `<label>`. The search label is visually hidden but read by screen readers.
- Error messages use `role="alert"` and inputs use `aria-invalid` and `aria-describedby`.
- Buttons use `aria-pressed` and `aria-expanded` where they toggle something.
- A clear focus outline is shown for keyboard users.
- The `lang="en"` attribute is set on the page.

## 12. Testing

We tested the application manually in Chrome on desktop and mobile screen sizes.

| # | Test case | Expected result | Result |
| --- | --- | --- | --- |
| 1 | Search with an empty box | "Please type at least 2 characters." | Pass |
| 2 | Search "pasta" | Matching recipe cards appear | Pass |
| 3 | Search a word with no results | "No recipes found" message | Pass |
| 4 | Click a category | Recipes from that category appear | Pass |
| 5 | Open a recipe | Photo, ingredients and instructions appear | Pass |
| 6 | Open `/planner` while logged out | Redirect to login page | Pass |
| 7 | Sign up with empty fields | Error under each field | Pass |
| 8 | Sign up with mismatched passwords | "Passwords do not match." | Pass |
| 9 | Sign up with a valid email and password | Account is created, user goes to planner | TODO |
| 10 | Log in with a wrong password | "Wrong email or password." | TODO |
| 11 | Add a recipe to favorites | Recipe appears on Favorites page | Pass |
| 12 | Add the same recipe to the same day twice | "Already planned" message | Pass |
| 13 | Refresh the page | User stays logged in; data is kept | TODO |
| 14 | Open an unknown URL | 404 page | Pass |
| 15 | Phone screen size | One-column layout and menu button | Pass |

> **TODO:** Tests 9, 10 and 13 need your Firebase project. Run them after setup and change TODO to Pass.

## 13. Deployment

The app is deployed on GitHub Pages with the `gh-pages` package:

1. Set `"homepage"` in `package.json`.
2. Add the `predeploy` and `deploy` scripts.
3. Run `npm run deploy`. Vite builds the app into `dist/` and `gh-pages` publishes it.

Two settings make the app work on GitHub Pages: `base: './'` in `vite.config.js` makes file
paths relative, and `HashRouter` keeps routes working when the page is refreshed. The GitHub
Pages domain was also added to Firebase's authorized domains so login works online.

**Updates in under 3 minutes:** GitHub Pages lets browsers cache files for 10 minutes. Each build
writes a `version.json` file; the app checks it every minute (`useUpdateCheck` hook) and reloads
itself when a new version is published, so changes appear within about a minute.

**Custom domain:** the site is served at `https://recipes.jeddah.dev` (a `CNAME` file in
`public/` plus a DNS CNAME record pointing to GitHub Pages).

## 14. Challenges and Solutions

| Challenge | Solution |
| --- | --- |
| Refreshing a page on GitHub Pages showed a 404 error | Used `HashRouter` instead of `BrowserRouter`. |
| The API returns ingredients as 20 separate fields | Wrote `getIngredients()` to turn them into one list. |
| The API returns `null` when nothing is found | Converted `null` to an empty array and showed a clear message. |
| Old search results sometimes replaced new ones | Ignored responses from older requests in the `useEffect` cleanup. |
| Each user needs their own favorites and plan | Saved data in `localStorage` under the user's Firebase ID. |
| Firebase error codes are hard to understand | Mapped them to simple messages. |
| Searching "pasta" returned only one recipe | Loaded all recipes once and also matched categories, cuisines and ingredients. |
| Some API recipes contain pork or alcohol | `isHalal()` checks every ingredient against a word list and hides those recipes. |
| Some instructions already had numbers ("STEP 1", "1.") so steps showed two numbers | `getSteps()` removes number-only lines and number prefixes. |
| Many API recipes had the wrong or no cuisine | Checked every recipe and stored corrections in `src/data/cuisineFixes.js`. |
| The API has few Arabic dishes | Added our own recipes in the same format in `src/data/localRecipes.js`. |
| Translating 650 recipes by hand is impossible | A one-time script (`scripts/translate-recipes.mjs`) machine-translated them into `public/arabic.json`, with hand-written names for well-known dishes. |
| Right-to-left layout | Set `dir="rtl"` on `<html>` and used CSS logical properties (`margin-inline-start`). |

## 15. Future Work

- Store favorites and plans in a cloud database (for example Firestore) to sync across devices.
- Review the machine translations by hand.
- Add password reset and Google sign-in.

## 16. Team Contributions

| Member | Contributions |
| --- | --- |
| Abdulaziz Alharbi | Firebase setup, AuthContext, sign up and login pages, form validation, ProtectedRoute, Navbar, routes |
| Abdullah Zaylaee | API module, Home, Search and Recipe Details pages, SearchBar with keyboard shortcuts, recipe cards, error handling |
| Ammar Alghamdi | PlannerContext, Favorites and Meal Planner pages, CSS and responsive design, accessibility, deployment, README |

## 17. Screenshots

> **TODO:** Insert screenshots here (the same ones used in the README), each with a caption:
> Figure 1: Home page · Figure 2: Search results · Figure 3: Recipe details ·
> Figure 4: Sign up form with validation errors · Figure 5: Favorites ·
> Figure 6: Weekly meal planner · Figure 7: Mobile view.

## 18. Conclusion

Recipe Planner meets the project requirements: it uses Firebase for user authentication,
protects private pages with protected routes, and fetches data from an external API. Through
this project we practiced React components, props, state, hooks, the Context API, routing,
API calls with error handling, form validation, responsive CSS, accessibility and deployment.
The result is a simple and useful tool that helps students and families decide what to cook
and plan their week.

## 19. References

1. React documentation: https://react.dev
2. React Router documentation: https://reactrouter.com
3. Firebase Authentication documentation: https://firebase.google.com/docs/auth
4. TheMealDB API: https://www.themealdb.com/api.php
5. Vite documentation: https://vite.dev
6. CPIT-405 course materials: https://cpit405.gitlab.io
