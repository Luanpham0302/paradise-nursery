# Paradise Nursery Shopping Application

Paradise Nursery is a responsive online houseplant shop built with React, Redux Toolkit, and Vite for the IBM React final project.

## Features
- Landing page with a company introduction, background illustration, and Get Started button.
- 18 distinct plants in three categories, with six plants in each category; each has a thumbnail, name, description and price.
- Redux shopping cart with add, remove and quantity-update reducers.
- Product and cart navigation, a dynamic total item count, disabled Add to Cart buttons for products already in the cart, and live line-item and grand totals.
- Checkout displays a Coming Soon message; Continue Shopping returns to the plant listing.

## Run locally
Requires Node.js 18 or later.

```bash
npm install
npm run dev
```
Open the local URL shown in the terminal. Run `npm run build` for a production build.

## Files
`App.jsx`, `AboutUs.jsx`, `App.css`, `CartSlice.jsx`, `ProductList.jsx`, `CartItem.jsx`, `main.jsx`.

Plant and background thumbnails are original stylized SVG illustrations stored in `public/images/` (not photographs). Prices are illustrative for the course demo; checkout does not process payments.
