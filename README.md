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
- **Arabic & Middle Eastern dishes**: about 120 of our own (Saudi, Gulf, Iraqi, Egyptian, Sudanese, Levantine, Turkish, Yemeni and North African) recipes
  (`src/data/localRecipes.js` and `src/data/regions/`), and every recipe's cuisine checked and corrected (`src/data/cuisineFixes.js`).
- **Arabic language with right-to-left layout**: one button switches the whole site, including
  recipe names, ingredients and steps (machine-translated into `public/arabic.json`).
- **Search in Arabic or English**: e.g. "كبسة", "دجاج", "مصرية" (spelling variants like ة/ه and أ/ا are treated the same).
- **Profile at sign up**: nationality and favorite cuisine (saved in Firestore). After logging in,
  the Home and Planner pages show your favorite cuisine with a few of its dishes.
- **View counts** (Firestore, shared by all visitors): each dish counts a view when it is opened and
  shows the total on its card; each cuisine button counts a view when clicked and shows its total.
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

### Firestore setup (needed for profiles and view counts)

1. Firebase console > **Build > Firestore Database > Create database** (production mode, any location).
2. Open the **Rules** tab, paste these rules and click **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // each user can only read and change their own profile
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // view counters: anyone can read them and add views
    match /stats/{name} {
      allow read: if true;
      allow write: if name in ['meals', 'cuisines'];
    }
  }
}
```

Until Firestore is enabled the site still works: profiles are kept in the browser and view counts are hidden.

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

| Home | Search by cuisine |
| --- | --- |
| ![Home page with search and a random recipe idea](screenshots/home.jpg) | ![Saudi Arabian recipes with view counts](screenshots/search.jpg) |

| Recipe details | Arabic (right-to-left) |
| --- | --- |
| ![Mansaf recipe details page](screenshots/details.jpg) | ![The Mansaf recipe in Arabic](screenshots/arabic.jpg) |

| Sign up with validation | Mobile view |
| --- | --- |
| ![Sign up form showing validation errors](screenshots/signup.jpg) | ![Search results on a phone](screenshots/mobile.jpg) |

## Project report

The full project report is in [docs/Recipe-Planner-Report.pdf](docs/Recipe-Planner-Report.pdf)
(editable Word version: [docs/Recipe-Planner-Report.docx](docs/Recipe-Planner-Report.docx)).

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
- `tr-iskender.jpg`: [İskender Kebap.jpg](https://commons.wikimedia.org/wiki/File:%C4%B0skender_Kebap.jpg)
- `tr-pide.jpg`: [Nazilli-kiymali-pide-20201023 143731.jpg](https://commons.wikimedia.org/wiki/File:Nazilli-kiymali-pide-20201023_143731.jpg)
- `tr-karniyarik.jpg`: [Karnıyarık.JPG](https://commons.wikimedia.org/wiki/File:Karn%C4%B1yar%C4%B1k.JPG)
- `tr-menemen.jpg`: [Turkish egg dish Menemen.jpg](https://commons.wikimedia.org/wiki/File:Turkish_egg_dish_Menemen.jpg)
- `tr-hunkar-begendi.jpg`: [Hünkarbeğendi.jpg](https://commons.wikimedia.org/wiki/File:H%C3%BCnkarbe%C4%9Fendi.jpg)
- `tr-ali-nazik.jpg`: [Ali Nazik.jpg](https://commons.wikimedia.org/wiki/File:Ali_Nazik.jpg)
- `tr-cig-kofte.jpg`: [Turkish çiğ köfte.jpg](https://commons.wikimedia.org/wiki/File:Turkish_%C3%A7i%C4%9F_k%C3%B6fte.jpg)
- `tr-simit.jpg`: [Simit-2x.JPG](https://commons.wikimedia.org/wiki/File:Simit-2x.JPG)
- `tr-gozleme.jpg`: [Gözleme.JPG](https://commons.wikimedia.org/wiki/File:G%C3%B6zleme.JPG)
- `tr-sutlac.jpg`: [Sütlaç (Turkish rice pudding).jpeg](https://commons.wikimedia.org/wiki/File:S%C3%BCtla%C3%A7_%28Turkish_rice_pudding%29.jpeg)
- `tr-kazandibi.jpg`: [Kazandibi (porsiyon).jpg](https://commons.wikimedia.org/wiki/File:Kazandibi_%28porsiyon%29.jpg)
- `tr-testi-kebab.jpg`: [Hatay usulü testi kebabı.jpg](https://commons.wikimedia.org/wiki/File:Hatay_usul%C3%BC_testi_kebab%C4%B1.jpg)
- `tr-kisir.jpg`: [Kisir.jpg](https://commons.wikimedia.org/wiki/File:Kisir.jpg)
- `tr-mercimek-koftesi.jpg`: [Mercimek köftesi.jpg](https://commons.wikimedia.org/wiki/File:Mercimek_k%C3%B6ftesi.jpg)
- `tr-ezogelin.jpg`: [Ezogelin soup.jpg](https://commons.wikimedia.org/wiki/File:Ezogelin_soup.jpg)
- `egy-macarona.jpg`: [Macarona bechamel.jpg](https://commons.wikimedia.org/wiki/File:Macarona_bechamel.jpg)
- `egy-hamam.jpg`: [Hamam mahshi.jpg](https://commons.wikimedia.org/wiki/File:Hamam_mahshi.jpg)
- `egy-sayadiyah.jpg`: [Fish Sayadieh.jpg](https://commons.wikimedia.org/wiki/File:Fish_Sayadieh.jpg)
- `egy-qatayef.jpg`: [Palestinian Qatayef 001.jpg](https://commons.wikimedia.org/wiki/File:Palestinian_Qatayef_001.jpg)
- `egy-kahk.jpg`: [Kahk.jpg](https://commons.wikimedia.org/wiki/File:Kahk.jpg)
- `egy-mehalabiya.jpg`: [Mhallabiyyeh (Arabic milk pudding).jpg](https://commons.wikimedia.org/wiki/File:Mhallabiyyeh_(Arabic_milk_pudding).jpg)
- `egy-kisra.jpg`: [Kissraa.jpg](https://commons.wikimedia.org/wiki/File:Kissraa.jpg)
- `egy-karkade.jpg`: [A glass of hibiscus tea 01.jpg](https://commons.wikimedia.org/wiki/File:A_glass_of_hibiscus_tea_01.jpg)
- `egy-sobia.jpg`: [كأس سوبيا.jpg](https://commons.wikimedia.org/wiki/File:%D9%83%D8%A3%D8%B3_%D8%B3%D9%88%D8%A8%D9%8A%D8%A7.jpg)
- `ym-saltah.jpg`: [Saltah.jpg](https://commons.wikimedia.org/wiki/File:Saltah.jpg)
- `ym-fahsa.jpg`: [Fahsa.jpg](https://commons.wikimedia.org/wiki/File:Fahsa.jpg)
- `ym-haneeth.jpg`: [Lamb haneeth at Marib restaurant, Springfield, Virginia.jpg](https://commons.wikimedia.org/wiki/File:Lamb_haneeth_at_Marib_restaurant,_Springfield,_Virginia.jpg)
- `ym-zurbian.jpg`: [Zurbian Image.jpg](https://commons.wikimedia.org/wiki/File:Zurbian_Image.jpg)
- `ym-bintalsahn.jpg`: [Bint al Sahn.png](https://commons.wikimedia.org/wiki/File:Bint_al_Sahn.png)
- `ym-malawah.jpg`: [Malawah.jpg](https://commons.wikimedia.org/wiki/File:Malawah.jpg)
- `ym-shafoot.jpg`: [Shafoot with Vegetables.jpg](https://commons.wikimedia.org/wiki/File:Shafoot_with_Vegetables.jpg)
- `ym-chicken-tagine.jpg`: [Moroccan food-Chicken tagine with preserved lemons and olives-01.jpg](https://commons.wikimedia.org/wiki/File:Moroccan_food-Chicken_tagine_with_preserved_lemons_and_olives-01.jpg)
- `ym-harira.jpg`: [Harira..JPG](https://commons.wikimedia.org/wiki/File:Harira..JPG)
- `ym-bastilla.jpg`: [Moroccan Pastilla.jpg](https://commons.wikimedia.org/wiki/File:Moroccan_Pastilla.jpg)
- `ym-couscous7.jpg`: [Moroccan cuisine-Couscous with vegetables.jpg](https://commons.wikimedia.org/wiki/File:Moroccan_cuisine-Couscous_with_vegetables.jpg)
- `ym-msemen.jpg`: [Msemmen.jpg](https://commons.wikimedia.org/wiki/File:Msemmen.jpg)
- `ym-zaalouk.jpg`: [Zaalouk 01.jpg](https://commons.wikimedia.org/wiki/File:Zaalouk_01.jpg)
- `ym-baghrir.jpg`: [Baghrir 1.jpg](https://commons.wikimedia.org/wiki/File:Baghrir_1.jpg)
- `ym-rechta.jpg`: [طبق الرشتة.jpg](https://commons.wikimedia.org/wiki/File:%D8%B7%D8%A8%D9%82_%D8%A7%D9%84%D8%B1%D8%B4%D8%AA%D8%A9.jpg)
- `ym-bazeen.jpg`: [Bazin.jpg](https://commons.wikimedia.org/wiki/File:Bazin.jpg)
- `lev-tabbouleh.jpg`: [Flickr - cyclonebill - Tabbouleh.jpg](https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Tabbouleh.jpg)
- `lev-manakish.jpg`: [Zaatar Mankousheh.jpg](https://commons.wikimedia.org/wiki/File:Zaatar_Mankousheh.jpg)
- `lev-sfeeha.jpg`: [Safeha, a Lebanese dish of Baalbek, 2017.jpg](https://commons.wikimedia.org/wiki/File:Safeha,_a_Lebanese_dish_of_Baalbek,_2017.jpg)
- `lev-fatteh-hummus.jpg`: [Palestinian Hummus Fatteh.jpg](https://commons.wikimedia.org/wiki/File:Palestinian_Hummus_Fatteh.jpg)
- `lev-kibbeh-sanieh.jpg`: [Kibbeh Bil Sanieh.jpg](https://commons.wikimedia.org/wiki/File:Kibbeh_Bil_Sanieh.jpg)
- `lev-shish-barak.jpg`: [Shish barak.jpg](https://commons.wikimedia.org/wiki/File:Shish_barak.jpg)
- `lev-mujaddara.jpg`: [Mujaddara.jpg](https://commons.wikimedia.org/wiki/File:Mujaddara.jpg)
- `lev-makdous.jpg`: [Makdous.jpg](https://commons.wikimedia.org/wiki/File:Makdous.jpg)
- `lev-muhammara.jpg`: [Muhammara.jpg](https://commons.wikimedia.org/wiki/File:Muhammara.jpg)
- `lev-qidreh.jpg`: [Qidreh.jpg](https://commons.wikimedia.org/wiki/File:Qidreh.jpg)
- `lev-qatayef.jpg`: [قطايف محشوة بالجبن.jpg](https://commons.wikimedia.org/wiki/File:%D9%82%D8%B7%D8%A7%D9%8A%D9%81_%D9%85%D8%AD%D8%B4%D9%88%D8%A9_%D8%A8%D8%A7%D9%84%D8%AC%D8%A8%D9%86.jpg)
- `lev-halawet-el-jibn.jpg`: [Halawet el Jibn with attar.jpg](https://commons.wikimedia.org/wiki/File:Halawet_el_Jibn_with_attar.jpg)
- `gulf-kleija.jpg`: [Kleeja 1.JPG](https://commons.wikimedia.org/wiki/File:Kleeja_1.JPG)
- `gulf-sambosa.jpg`: [Samboosa.JPG](https://commons.wikimedia.org/wiki/File:Samboosa.JPG)
- `gulf-balaleet.jpg`: [Balaleet 2019.jpg](https://commons.wikimedia.org/wiki/File:Balaleet_2019.jpg)
- `gulf-thareed.jpg`: [Tharid..JPG](https://commons.wikimedia.org/wiki/File:Tharid..JPG)
- `gulf-khanfaroosh.jpg`: [Khanfaroosh at Souq Waqif.jpg](https://commons.wikimedia.org/wiki/File:Khanfaroosh_at_Souq_Waqif.jpg)
- `gulf-masgouf.jpg`: [Masgouf.jpg](https://commons.wikimedia.org/wiki/File:Masgouf.jpg)
- `gulf-tashreeb.jpg`: [Tashreeb Iraqi.JPG](https://commons.wikimedia.org/wiki/File:Tashreeb_Iraqi.JPG)
- `gulf-quzi.jpg`: [Iraqi Quzi.jpg](https://commons.wikimedia.org/wiki/File:Iraqi_Quzi.jpg)
