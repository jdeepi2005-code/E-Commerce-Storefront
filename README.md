# ShopEase – E-Commerce Storefront

A responsive React e-commerce storefront built with the Fake Store API. This is a front-end learning project; it does not process real payments or store orders on a server.

## Features

- Product listing fetched from Fake Store API
- Product details page using a dynamic route
- Search products by title
- Filter products by category
- Sort by price (low to high and high to low)
- Add products to a shopping cart
- Increase, decrease and remove cart items
- Live cart badge and automatic total calculation
- Cart persistence with localStorage
- Loading, error, empty-cart and 404 states
- Responsive layout for desktop, tablet and mobile

## Tech stack

- React with functional components and hooks
- Vite
- React Router DOM
- Context API
- Plain CSS
- Fetch API
- Fake Store API

## Run locally

1. Install Node.js (LTS).
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal.

To create a production build:

```bash
npm run build
```

## API endpoints used

- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`
- `https://fakestoreapi.com/products/:id`

## Screenshots

Add your own desktop and mobile screenshots here after running the project.

- Desktop: `screenshots/desktop.png`
- Mobile: `screenshots/mobile.png`

## Deployment

Deploy the project using Vercel or Netlify. For Vercel, import the GitHub repository and use the default Vite build settings:
- Build command: `npm run build`
- Output directory: `dist`

Add your deployed URL here: `[Your live URL]`

## AI usage note

AI assistance was used to help create the initial project structure, explain React concepts, and troubleshoot code. Review, test, and understand every file before submitting. Update this note to accurately describe the assistance used during your own work.

## Important

The checkout button is a demonstration only. No payment is collected. The Fake Store API supplies sample product data; cart changes are maintained locally in React state and localStorage.
