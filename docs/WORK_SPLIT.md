# Work Split Plan

The rubric requires the GitHub repository to show **every member's contributions**.
Each member owns the files below and commits them **from their own GitHub account**.
Every member must be able to explain their own files during the demo.

## Abdulaziz Alharbi: Authentication and Routing

| File | What it does |
| --- | --- |
| `src/firebase.js` | Connects the app to Firebase |
| `src/contexts/AuthContext.jsx` | Stores the logged-in user; `signup`, `login`, `logout` |
| `src/components/ProtectedRoute.jsx` | Sends guests to `/login` |
| `src/components/Navbar.jsx` | Navigation links, mobile menu, logout button |
| `src/components/FormField.jsx` | Reusable input with label and error |
| `src/utils/validation.js` | Email/password validation, Firebase error messages |
| `src/pages/Login.jsx`, `src/pages/Signup.jsx` | Login and sign-up forms |
| `src/App.jsx` | All routes |

Rubric items to explain: Routing and Navigation, Form Validation, Key Features (auth + protected routes), Props.

## Abdullah Zaylaee: API and Recipes

| File | What it does |
| --- | --- |
| `src/api/mealdb.js` | All `fetch` calls to TheMealDB, with error checks |
| `src/components/SearchBar.jsx` | Search form, validation, `/` and `Escape` keyboard shortcuts |
| `src/components/RecipeCard.jsx`, `RecipeGrid.jsx` | Reusable recipe cards |
| `src/components/Message.jsx` | Loading / error / success messages |
| `src/pages/Home.jsx` | Home page and random recipe |
| `src/pages/Search.jsx` | Search by name / category, URL search params |
| `src/pages/RecipeDetails.jsx` | Recipe details, `useParams` |

Rubric items to explain: API Fetching, User Events, React Components, State (`useState`, `useEffect`).

Abdullah also owns the halal filter and recipe data: `src/utils/halal.js`, `src/utils/recipeText.js`, `src/data/*` and `scripts/translate-recipes.mjs`.

## Ammar Alghamdi: Planner, Design and Deployment

| File | What it does |
| --- | --- |
| `src/contexts/PlannerContext.jsx` | Favorites + weekly plan, saved in `localStorage` |
| `src/pages/Favorites.jsx` | Favorites page (protected) |
| `src/pages/Planner.jsx` | Weekly meal planner (protected) |
| `src/pages/ShoppingList.jsx` | Shopping list from the plan (protected) |
| `src/contexts/LanguageContext.jsx`, `src/i18n/translations.js` | Arabic / English and RTL |
| `src/hooks/useUpdateCheck.js` | Reload when a new version is deployed |
| `src/pages/NotFound.jsx`, `src/components/Footer.jsx` | 404 page, footer |
| `src/index.css` | All styling and responsive design |
| `vite.config.js`, `package.json` | Build and deploy settings |
| `README.md`, `screenshots/` | Documentation |

Rubric items to explain: CSS, Accessibility, State Management (context), Deployment, Documentation.

## Suggested commit order

1. **Ammar Alghamdi** creates the GitHub repo, adds the other two as collaborators, and pushes the
   project setup: `package.json`, `package-lock.json`, `vite.config.js`, `index.html`,
   `.gitignore`, `public/`, `src/main.jsx`.
2. **Abdulaziz Alharbi** pulls, then commits the authentication and routing files.
3. **Abdullah Zaylaee** pulls, then commits the API, search and recipe files.
4. **Ammar Alghamdi** pulls, then commits the planner pages, CSS and README.
5. Everyone pulls. Ammar Alghamdi runs `npm run deploy`.

Commands for each member:

```bash
git pull
git add <your files>
git commit -m "Add search page and API calls"
git push
```

Small, clear commits from all three members look better than one big commit.
