# Project Proposal: Recipe Planner

**Course:** CPIT-405 Internet Applications
**Team members:** Abdulaziz Alharbi, Abdullah Zaylaee, Ammar Alghamdi

---

## 1. Project Idea

### The problem

Many university students and busy families ask the same question every day: *"What should we
cook today?"* Finding a recipe takes time. People search many websites, forget recipes they
liked, and end up ordering fast food or cooking the same few meals every week. There is no
simple place to find a recipe, keep it, and plan the week's meals.

### Target users

- University students who cook for themselves and have little time.
- Families who want to plan the week's meals in advance.

### Our solution

**Recipe Planner** is a React web application that lets users:

1. **Search for recipes** by name (for example "chicken") or browse by category
   (Beef, Seafood, Vegetarian, Dessert, and more).
2. **View recipe details**: photo, category, cuisine, ingredients with amounts,
   step-by-step instructions and a YouTube video link.
3. **Create an account and log in** to save personal data.
4. **Save favorite recipes** to find them again quickly.
5. **Plan the week**: add recipes to any day from Sunday to Saturday, remove them, or clear
   the whole week.

### How it meets the project requirements

| Requirement | How we meet it |
| --- | --- |
| User authentication | Firebase Authentication (email and password): sign up, log in, log out. |
| Protected routes | "Favorites" and "Meal Planner" pages are only for logged-in users. Guests are redirected to the login page. |
| API integration | TheMealDB API to search recipes, list categories, get recipe details and a random recipe. |

### Technologies

React (with Vite), React Router, Firebase Authentication, TheMealDB API, CSS, GitHub Pages.

---

## 2. Paper Prototype

> **TODO:** Draw each screen below on paper (or with a low-fidelity tool), take a photo,
> and put the photos in the PDF under the matching heading. Draw arrows between the screens
> to show the navigation flow.

### Screen 1: Home page

- Top navigation bar: logo "Recipe Planner", links **Home**, **Search**, **Log in**, **Sign up**.
- Big title "Plan your week, one meal at a time" with a short description.
- Search box with a **Search** button.
- "Need an idea? Try this recipe" section: one random recipe card with a **Show another** button.
- "How it works": 3 steps: Search, Save, Plan.

### Screen 2: Search page

- Search box at the top.
- Row of category buttons (Beef, Chicken, Dessert, ...).
- Results shown as a grid of cards (photo + recipe name).
- Messages for: loading, no results, and errors.

### Screen 3: Recipe details page

- Back button.
- Large photo, recipe name, category and cuisine tags.
- **Add to favorites** button.
- "Add to meal plan" drop-down list (days of the week) + **Add** button.
- Ingredients list (name and amount) and numbered instructions.
- Guests see "Log in to save this recipe" instead of the buttons.

### Screen 4: Sign up and Log in pages

- Form with Email, Password (and Confirm password for sign up).
- Error message under each invalid field.
- Link to switch between Log in and Sign up.

### Screen 5: Favorites page (protected)

- Grid of saved recipe cards, each with a **Remove** button.
- Empty message with a link to search, when there are no favorites.

### Screen 6: Meal Planner page (protected)

- Title "My meal plan", the user's email and the number of planned meals.
- 7 boxes, one for each day (Sunday to Saturday).
- Each box lists the planned recipes with a small photo and a ✕ remove button.
- **Clear week** button.

### Navigation flow

```
Home ──search──> Search ──click card──> Recipe Details
 │                                         │
 │                       (guest) "Log in" ─┘──> Log in ──> back to Recipe Details
 │                                         │
 │                        (logged in) Add to favorites / Add to meal plan
 │
 ├── Sign up ──> Meal Planner
 ├── Log in  ──> Meal Planner
 └── Favorites / Meal Planner (guest) ──redirect──> Log in
```

---

## 3. Team Members and Roles

| Member | Role | Main responsibilities |
| --- | --- | --- |
| Abdulaziz Alharbi | Authentication & Routing | Firebase setup, sign up / log in / log out, protected routes, navigation bar, app routes, form validation |
| Abdullah Zaylaee | API & Recipes | TheMealDB API calls, Home page, search, categories, recipe details page, loading and error handling |
| Ammar Alghamdi | Planner, Design & Deployment | Favorites and meal planner, CSS and responsive design, accessibility, GitHub Pages deployment, README |
