# 🌌 Galaxy Retail

A premium, high-fidelity, and feature-rich E-Commerce storefront web application. Built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**, Galaxy Retail provides an immersive, smooth, and modern shopping experience.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** (v18 or higher) and **npm** installed.

### Setup & Run Commands

You can run these commands directly from the root workspace directory:

- **Install dependencies**: `npm install`
- **Start local development server**: `npm run dev`
- **Build production assets**: `npm run build`
- **Deploy to GitHub Pages**: `npm run deploy`

---

## 🛠️ Tech Stack & Key Libraries

| Category | Technology / Library | Description |
| :--- | :--- | :--- |
| **Core Framework** | [React 19](https://react.dev/) | Utilizing functional components, context, and state management hooks. |
| **Build & Tooling** | [Vite](https://vite.dev/) | Provides super-fast builds and Hot Module Replacement (HMR) during development. |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Incorporates the latest utility-first styling features and configuration integration. |
| **Routing** | [React Router DOM v7](https://reactrouter.com/) | Handles routing, path matches, dynamic parameter loading, and transitions. |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | powers fluid page-level transitions, hover micro-interactions, and animations. |
| **Data Fetching** | [Axios](https://axios-http.com/) | Configured to fetch catalog data asynchronously from the [DummyJSON API](https://dummyjson.com). |
| **State Management** | React Context API | Global states managed cleanly through `CartContext` and `ThemeContext`. |
| **Form Handling** | [React Hook Form](https://react-hook-form.com/) | Manages client-side form state and validation during the checkout flow. |
| **Alerts & Toasts** | [React Toastify](https://fkhadra.github.io/react-toastify/) | Modern, non-intrusive notifications for cart updates and general application events. |

---

## ✨ Key Features

1. **Premium & Modern UI/UX**
   - High-contrast, clean typography powered by dark and light themes.
   - Glassmorphism header navbar with live badge counters for the Cart and Wishlist.
   - Elegant hero section and featured products showcase with responsive product layouts.
   
2. **Product Directory, Filter & Search**
   - Search by product name, description, or keyword dynamically.
   - Filter by product categories retrieved straight from the backend.
   - Sorting options to view items by price (low to high, high to low), rating, or default order.

3. **Detailed Product Page**
   - Renders high-quality product images, stock status, ratings, user reviews, and pricing (including discount percentage calculations).
   - Instant "Add to Cart" and "Add to Wishlist" capabilities.

4. **Cart Management System**
   - Modify product quantities directly in the cart drawer/page.
   - Dynamically calculates the subtotal, estimated tax, and final total.
   - Items can be removed completely or clear the cart in a single click.

5. **Wishlist Sync**
   - Add items to a persistent wishlist with a single click.
   - LocalStorage synchronization prevents wishlist items from resetting on page reloads.

6. **Interactive Checkout Flow**
   - Client-side checkout form with live validation using React Hook Form.
   - Interactive feedback upon checkout completion.

7. **System & Client Theme Integration**
   - Real-time dark mode/light mode switch.
   - Remembers user preferences via `localStorage` and falls back to system preferences if not set.

---

## 📁 Project Architecture

The source folder (`src/`) is systematically organized as follows:

```bash
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx           # Global sticky navbar with search, theme switch, cart/wishlist badges
│   ├── ProductCard.jsx      # Individual product grid items with hover animations & action buttons
│   ├── ProductGrid.jsx      # Responsive grid wrapper for product listings
│   ├── ProductSkeleton.jsx  # Shimmer effect placeholders during asynchronous loading state
│   └── ScrollToTop.jsx      # Helper component to reset scroll position on page transitions
├── context/             # React Context Providers for global state
│   ├── CartContext.jsx      # Manages cart array, wishlist array, buy-now operations, localStorage sync
│   └── ThemeContext.jsx     # Manages light/dark mode preference logic
├── hooks/               # Custom reusable React hooks
│   ├── useCart.js           # Shortcut hook for accessing CartContext
│   ├── useDebounce.js       # Utility to debounce input (like search field queries)
│   ├── useProducts.js       # Fetches and caches product lists from the API client
│   └── useTheme.js          # Shortcut hook for accessing ThemeContext
├── pages/               # Page components rendered by React Router
│   ├── Home.jsx             # Hero section, statistics, and handpicked featured items
│   ├── Products.jsx         # Product catalog page with full category filter, search, and sorting
│   ├── ProductDetails.jsx   # Product info sheet (specs, images gallery, reviews, pricing calculation)
│   ├── Cart.jsx             # Shopping cart item editor and order summary calculations
│   ├── Wishlist.jsx         # Wishlist viewer with easy add-to-cart operations
│   └── Checkout.jsx         # Form fields validation and transaction success state
├── services/            # API integration Layer
│   └── api.js               # Axios instance config matching target API routes (DummyJSON)
├── App.css              # Custom styling definitions
├── index.css            # Entry-point Tailwind imports
├── App.jsx              # Routing configurations wrapped in Framer Motion's AnimatePresence
└── main.jsx             # App bootstrapper (react root, theme wrapper, router configuration)
```

---

## 🛠️ Local Development & Installation

Follow these steps to run the project locally on your machine:

### 1. Clone the Repository
```bash
git clone <repository_url>
cd E-Commerce
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:5173/Galaxy-Retail/](http://localhost:5173/Galaxy-Retail/) in your browser to view the application.

### 4. Build for Production
```bash
npm run build
```
This generates optimized static files inside the `dist` directory.

### 5. Deploy to GitHub Pages
```bash
npm run deploy
```

---
