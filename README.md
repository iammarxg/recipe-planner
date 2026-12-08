# 🍲 Recipe Planner

Recipe Planner is a React web app that helps **busy students and families** decide what to cook.
Users can search thousands of recipes, view ingredients and step-by-step instructions, save their
favorite recipes, and build a **weekly meal plan**.

**Live demo:** https://recipes.jeddah.dev/

CPIT-405 Internet Applications, Course Project.

## Team

| Member | Role |
| --- | --- |
| Abdulaziz Alharbi | Authentication, routing and navigation |
| Abdullah Zaylaee | API integration, search and recipe details |
| Ammar Alghamdi | Favorites, meal planner, styling and deployment |

## Features

- **User authentication** with Firebase (sign up, log in, log out).
- **Protected routes**: the Favorites and Meal Planner pages are only for logged-in users.
  Visitors are redirected to the login page, then sent back after logging in.
- **API integration** with [TheMealDB](https://www.themealdb.com/api.php):
  search by name, browse by category, recipe details and a random "recipe idea".
- **Favorites**: save and remove recipes.
- **Weekly meal planner**: add recipes to any day of the week, remove them, or clear the week.
- **Form validation** on search, login and sign-up forms with clear error messages.
- **Keyboard shortcuts**: press `/` to jump to the search box and `Escape` to clear it.
- **Responsive design** for phones, tablets and desktops (mobile menu below 800px).
- **Accessibility**: semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`),
  alt text on every image, labelled form fields, and `role="alert"` for error messages.

## Technologies

- React 19 + Vite
- React Router 7
- Firebase Authentication (Email/Password)
- TheMealDB API (free, no key needed)
- Plain CSS (Flexbox, Grid, media queries)
- GitHub Pages (`gh-pages` package)

## Project structure

```
src/
├── api/mealdb.js              # All fetch calls to TheMealDB
├── components/                # Reusable components
│   ├── FormField.jsx          # Labelled input + error message
│   ├── Footer.jsx
│   ├── Message.jsx            # Loading / error / success messages
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx     # Redirects guests to /login
│   ├── RecipeCard.jsx
│   ├── RecipeGrid.jsx
│   └── SearchBar.jsx
├── contexts/
│   ├── AuthContext.jsx        # Logged-in user + signup/login/logout
│   └── PlannerContext.jsx     # Favorites + weekly meal plan
├── pages/                     # One component per route
│   ├── Home.jsx  Search.jsx  RecipeDetails.jsx
│   ├── Login.jsx  Signup.jsx
│   ├── Favorites.jsx  Planner.jsx  NotFound.jsx
├── utils/validation.js        # Form validation helpers
├── firebase.js                # Firebase setup
├── App.jsx                    # Routes
├── main.jsx
└── index.css                  # All styles
```

## Pages and routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/search` | Search by name or category | Public |
| `/recipe/:id` | Recipe details | Public (saving needs login) |
| `/login` | Log in | Public |
| `/signup` | Sign up | Public |
| `/favorites` | My favorite recipes | **Protected** |
| `/planner` | My weekly meal plan | **Protected** |
| `*` | 404 Not Found | Public |

## Getting started

### 1. Requirements

- [Node.js](https://nodejs.org) (version 20 or newer)

### 2. Install

```bash
git clone https://github.com/iammarxg/recipe-planner.git
cd recipe-planner
npm install
```

### 3. Set up Firebase

1. Go to the [Firebase console](https://console.firebase.google.com) and create a new project.
2. Open **Build > Authentication > Get started**, and enable **Email/Password**.
3. Open **Project settings > Your apps**, click the web icon `</>` and register a web app.
4. Copy the `firebaseConfig` object and paste it into `src/firebase.js`.
5. In **Authentication > Settings > Authorized domains**, add `recipes.jeddah.dev`
   so login works on the deployed site.

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### 5. Build

```bash
npm run build
```

## Deployment (GitHub Pages)

1. In `package.json`, `"homepage"` is set to `https://recipes.jeddah.dev`, and `public/CNAME` holds the custom domain `recipes.jeddah.dev` (a DNS CNAME record points it to `iammarxg.github.io`).
2. Run:

```bash
npm run deploy
```

This builds the app into `dist/` and pushes it to the `gh-pages` branch.
3. On GitHub, open **Settings > Pages** and choose the `gh-pages` branch as the source.

The app uses `HashRouter` (URLs like `/#/search`) and `base: './'` in `vite.config.js`,
so pages keep working when you refresh them on GitHub Pages.

## Screenshots

<!-- TODO: take screenshots and save them in a "screenshots" folder -->

| Home | Search |
| --- | --- |
| ![Home page](screenshots/home.png) | ![Search results](screenshots/search.png) |

| Recipe details | Meal planner |
| --- | --- |
| ![Recipe details page](screenshots/details.png) | ![Weekly meal planner](screenshots/planner.png) |

| Login | Mobile view |
| --- | --- |
| ![Login form](screenshots/login.png) | ![Mobile layout](screenshots/mobile.png) |

## Notes

- Favorites and meal plans are saved in the browser's `localStorage`, under each user's
  Firebase ID. They stay after a refresh, but are not shared between different browsers.
- The Firebase web config is not a secret. It is safe to keep in the code.
