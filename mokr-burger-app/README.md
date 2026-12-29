# Mokr Burger — React + Vite + Tailwind CSS

A fast-food online ordering web app styled with the **Mokr Burger** template and structured with the **Campus Café** multi-page React Router architecture.

## Project Structure

```
src/
  data/menu.js
  components/Navbar.jsx
  components/FoodCard.jsx
  pages/Home.jsx
  pages/Menu.jsx
  pages/FoodDetail.jsx
  pages/Cart.jsx
  pages/NotFound.jsx
  App.jsx
  main.jsx
  index.css
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```

## Deploy to GitHub Pages

1. Replace `<your-username>` in `package.json` (`homepage`) with your GitHub username.
2. If you rename the repository, update both `homepage` in `package.json` and `base` in `vite.config.js`.
3. Push to GitHub and run:
   ```bash
   npm run deploy
   ```
