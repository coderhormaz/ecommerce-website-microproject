# TechStore: React E-commerce Micro Project

TechStore is a small online shop front end built with React 19, Vite and React Bootstrap as a college micro project. You can search six gadgets, add them to a cart and see the order total. There is no backend, login or payment.

## Features

- Product grid with six gadgets, their categories and prices in rupees
- Search box that filters products by name as you type
- Cart with quantity buttons, line totals, item count, subtotal and a clear button
- Separate cart page with React Router, and a cart counter in the navigation bar
- Responsive layout with Bootstrap

## Tech stack

| Part | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| React Router | 7 |
| Bootstrap / React Bootstrap | 5.3 / 2.10 |

## Getting started

You need a current version of [Node.js](https://nodejs.org).

```bash
git clone https://github.com/coderhormaz/ecommerce-website-microproject.git
cd ecommerce-website-microproject
npm install
npm run dev
```

Open the address Vite prints, usually http://localhost:5173.

Other commands: `npm run build`, `npm run preview` and `npm run lint`.

## Project structure

```text
src/
├── App.jsx     products, pages, cart logic and navigation
├── App.css     custom styles
└── main.jsx    entry point and router
```

## Limitations

- Products are written directly in `src/App.jsx`.
- The cart is kept in memory, so refreshing the page empties it.
- The checkout button is disabled, and the ratings, offers and delivery text are sample content.

## Possible improvements

- Save the cart in `localStorage`
- Move products to a JSON file or an API, and split `App.jsx` into components
- Add product detail pages and category filters
- Rename the package: `package.json` still says `smart-traffic-system`

## Author

Built by [Hormaz Daruwala](https://hormazdaruwala.com) ([@coderhormaz](https://github.com/coderhormaz)) and Deev.
