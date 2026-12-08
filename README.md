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
- **Protected routes**: the Favorites, Meal Planner and Shopping List pages are only for logged-in users.
  Visitors are redirected to the login page, then sent back after logging in.
- **API integration** with [TheMealDB](https://www.themealdb.com/api.php):
  search by name, category, cuisine or ingredient, recipe details and a random "recipe idea".
  All 600+ recipes are saved in `public/recipes.json` (see below), and TheMealDB is checked in the background for new ones.
- **Halal only**: recipes with pork, alcohol, gelatin and similar ingredients are hidden (`src/utils/halal.js`).
- **Arabic & Middle Eastern dishes**: 45 of our own Saudi, Egyptian, Levantine and Turkish recipes
  (`src/data/localRecipes.js`), and every recipe's cuisine checked and corrected (`src/data/cuisineFixes.js`).
- **Arabic language with right-to-left layout**: one button switches the whole site, including
  recipe names, ingredients and steps (machine-translated into `public/arabic.json`).
- **Search in Arabic or English**: e.g. "كبسة", "دجاج", "مصرية" (spelling variants like ة/ه and أ/ا are treated the same).
- **Shopping list**: the ingredients of every planned meal in one checklist you can tick off and print.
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
| `/shopping-list` | Shopping list from the meal plan | **Protected** |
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

### Where the recipes come from

- `npm run deploy` first runs `scripts/cache-recipes.mjs`, which downloads every recipe from
  TheMealDB, removes the non-halal ones and saves them to `public/recipes.json`.
  Every deploy therefore ships the newest recipes.
- When the site opens it loads that one file (fast, and works even if TheMealDB is down),
  then asks TheMealDB in the background for any recipe added since the last deploy.
- Arabic text for the recipes is made once with `node scripts/translate-recipes.mjs`
  (it only translates recipes that are not in `public/arabic.json` yet).

### Updates appear within a minute

GitHub Pages lets browsers cache files for 10 minutes. Every build writes a `version.json`
file, and the app checks it every 60 seconds; when it changes, the page reloads itself.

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

## Photo credits

Photos for our local recipes (in `public/images/`) are from Wikimedia Commons, used under their free licenses. See each file page for the author and exact license.

- `mahshi.jpg`: [Speca te mbushura me mish.JPG](https://commons.wikimedia.org/wiki/File:Speca_te_mbushura_me_mish.JPG)
- `hawawshi.jpg`: [Egyptian meatloaf.jpg](https://commons.wikimedia.org/wiki/File:Egyptian_meatloaf.jpg)
- `ummali.jpg`: [Umm Ali.JPG](https://commons.wikimedia.org/wiki/File:Umm_Ali.JPG)
- `basbousa.jpg`: [Basboosa.jpg](https://commons.wikimedia.org/wiki/File:Basboosa.jpg)
- `saleeg.jpg`: [The Hijazi Saleeg.jpg](https://commons.wikimedia.org/wiki/File:The_Hijazi_Saleeg.jpg)
- `harees.jpg`: [Armenian Harisa.JPG](https://commons.wikimedia.org/wiki/File:Armenian_Harisa.JPG)
- `luqaimat.jpg`: [Sam'dan lokma tatlisi.jpg](https://commons.wikimedia.org/wiki/File:Sam'dan_lokma_tatlisi.jpg)
- `mansaf.jpg`: [Mansaf, the traditional dish of Jordan.jpg](https://commons.wikimedia.org/wiki/File:Mansaf,_the_traditional_dish_of_Jordan.jpg)
- `maqluba.jpg`: [Makluba.JPG](https://commons.wikimedia.org/wiki/File:Makluba.JPG)
- `musakhan.jpg`: [Mushakhan Dish.jpg](https://commons.wikimedia.org/wiki/File:Mushakhan_Dish.jpg)
- `kibbeh.jpg`: [Kibbeh3.jpg](https://commons.wikimedia.org/wiki/File:Kibbeh3.jpg)
- `fattoush.jpg`: [Fattoush mixed-salad.jpg](https://commons.wikimedia.org/wiki/File:Fattoush_mixed-salad.jpg)
- `marsah.jpg`: [مرسه.JPG](https://commons.wikimedia.org/wiki/File:%D9%85%D8%B1%D8%B3%D9%87.JPG)
- `masoub.jpg`: [Yemeni Masoob.jpg](https://commons.wikimedia.org/wiki/File:Yemeni_Masoob.jpg)
- `manto.jpg`: [Manti 1.jpg](https://commons.wikimedia.org/wiki/File:Manti_1.jpg)
- `waragenab.jpg`: [Warak enab.jpg](https://commons.wikimedia.org/wiki/File:Warak_enab.jpg)
- `asidah.jpg`: [Aseeda & Mulah (7418971936).jpg](https://commons.wikimedia.org/wiki/File:Aseeda_&_Mulah_(7418971936).jpg)
- `matazeez.jpg`: [مطازيز.jpg](https://commons.wikimedia.org/wiki/File:%D9%85%D8%B7%D8%A7%D8%B2%D9%8A%D8%B2.jpg)
- `kofta.jpg`: [EgFoodKofta.jpg](https://commons.wikimedia.org/wiki/File:EgFoodKofta.jpg)
- `areeka.jpg`: [Arika, a Saudi dish.jpg](https://commons.wikimedia.org/wiki/File:Arika,_a_Saudi_dish.jpg)
- `galaba.jpg`: [طبق كبدة علي النار 03.jpg](https://commons.wikimedia.org/wiki/File:%D8%B7%D8%A8%D9%82_%D9%83%D8%A8%D8%AF%D8%A9_%D8%B9%D9%84%D9%8A_%D8%A7%D9%84%D9%86%D8%A7%D8%B1_03.jpg)
- `mugalgal.jpg`: [Kavurma (lamb).jpg](https://commons.wikimedia.org/wiki/File:Kavurma_(lamb).jpg)
- `kebda.jpg`: [Kebda Iskandarani( Alexandria Liver) sandowichs.jpg](https://commons.wikimedia.org/wiki/File:Kebda_Iskandarani(_Alexandria_Liver)_sandowichs.jpg)
- `tamees.jpg`: [Tamees (1).JPG](https://commons.wikimedia.org/wiki/File:Tamees_(1).JPG)
- `tameescheese.jpg`: [Cheese naan 20260427 - 01.jpg](https://commons.wikimedia.org/wiki/File:Cheese_naan_20260427_-_01.jpg)
- `adas.jpg`: [شوربة العدس.jpg](https://commons.wikimedia.org/wiki/File:%D8%B4%D9%88%D8%B1%D8%A8%D8%A9_%D8%A7%D9%84%D8%B9%D8%AF%D8%B3.jpg)
- `bamia.jpg`: [Bamia-Ocras tomate (cropped).JPG](https://commons.wikimedia.org/wiki/File:Bamia-Ocras_tomate_(cropped).JPG)
- `kousa.jpg`: [Kabak kalye.jpg](https://commons.wikimedia.org/wiki/File:Kabak_kalye.jpg)
- `musaqaa.jpg`: [مسقعة مع جبنة.jpg](https://commons.wikimedia.org/wiki/File:%D9%85%D8%B3%D9%82%D8%B9%D8%A9_%D9%85%D8%B9_%D8%AC%D8%A8%D9%86%D8%A9.jpg)
- `edam.jpg`: [Etli türlü.jpg](https://commons.wikimedia.org/wiki/File:Etli_t%C3%BCrl%C3%BC.jpg)
- `edambatates.jpg`: [Haşlama.jpg](https://commons.wikimedia.org/wiki/File:Ha%C5%9Flama.jpg)
- `dajajshawaya.jpg`: [RotisserieChicken.jpg](https://commons.wikimedia.org/wiki/File:RotisserieChicken.jpg)
- `dajajfahm.jpg`: [Home made Grilled Chicken in charcoal.jpg](https://commons.wikimedia.org/wiki/File:Home_made_Grilled_Chicken_in_charcoal.jpg)
- `kebab.jpg`: [Adana kebab.jpg](https://commons.wikimedia.org/wiki/File:Adana_kebab.jpg)
- `shishtawook.jpg`: [Shish taouk.jpg](https://commons.wikimedia.org/wiki/File:Shish_taouk.jpg)
- `hashikabsa.jpg`: [Kabsa.jpg](https://commons.wikimedia.org/wiki/File:Kabsa.jpg)
- `wagyu.jpg`: [Griddled wagyu beef.jpg](https://commons.wikimedia.org/wiki/File:Griddled_wagyu_beef.jpg)
- `kabsahmacarona.jpg`: [Tomato macaroni.jpg](https://commons.wikimedia.org/wiki/File:Tomato_macaroni.jpg)
- `yagmosh.jpg`: [Sambousek (4009290205).jpg](https://commons.wikimedia.org/wiki/File:Sambousek_(4009290205).jpg)
- `sireh.jpg`: [Suya with pepper sauce.jpg](https://commons.wikimedia.org/wiki/File:Suya_with_pepper_sauce.jpg)
- `magshoosh.jpg`: [طبق المقشوش السعودي.jpg](https://commons.wikimedia.org/wiki/File:%D8%B7%D8%A8%D9%82_%D8%A7%D9%84%D9%85%D9%82%D8%B4%D9%88%D8%B4_%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A.jpg)
