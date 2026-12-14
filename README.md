# Thendral Organics – Shop

Student name: `<NAME>`  
Register number: `urk23ai1064`  
College and department: `<COLLEGE>`, `<DEPT>`  
Selected job role: Front-end Developer (JRBA Section 2)  
Project/scenario name: Thendral Organics  

## Project overview

Thendral Organics is a responsive, accessible e-commerce storefront for a fictional organic shop in Gandhipuram, Coimbatore. It displays local millets, cold-pressed oils, spices, and snacks loaded dynamically from JSON, with live case-insensitive search, category filtering, out-of-stock handling, and an interactive shopping cart. Built using only plain HTML, CSS, and JavaScript with no external frameworks or libraries.

## Live site: https://Vishwa-2345.github.io/jrba-frontend-urk23ai1064/

## Folder and file list

- `index.html` — Semantic HTML5 page structure (header, navigation, hero, search/filter controls, product grid, about/contact sections, and footer).
- `css/style.css` — Mobile-first responsive CSS Grid layout (1/2/4 columns), color variables, `:focus-visible` outlines, and WCAG 2.2 AA contrast/target-size styles.
- `js/app.js` — Fetches `data/products.json`, renders product cards, handles category filter buttons (`aria-pressed`), live search, and result/status messages.
- `js/cart.js` — Shopping cart state and functions (`addToCart`, `removeFromCart`, `getCartTotal`, `renderCart`) with bug fixes applied.
- `data/products.json` — Product catalog of 10 organic items with ID, name, category, price, and stock status.
- `README.md` — Project documentation, file overview, tools used, and local setup instructions.
- `BUGS.md` — Markdown bug report documenting all 6 bugs found and fixed in `js/cart.js`.

## Tools used

- VS Code
- Live Server
- Chrome DevTools
- Lighthouse
- Git & GitHub Pages
- Antigravity (AI pair-programming assistant)

## How to run

1. Clone the repository:
   ```bash
   git clone https://github.com/Vishwa-2345/jrba-frontend-urk23ai1064.git
   cd jrba-frontend-urk23ai1064
   ```
2. Open the folder in VS Code and click **Go Live** with the **Live Server** extension (or run `npx serve` in the project folder).
3. Open the local server URL in your browser (e.g., `http://localhost:5500`).  
   **Note:** Do not open `index.html` directly with `file://`, because `fetch("data/products.json")` is blocked by browser CORS security rules on `file://` URLs.

## Demo video: <paste Drive link>

## AI Usage Log: <paste Drive link to FE_urk23ai1064_AI_Log>
