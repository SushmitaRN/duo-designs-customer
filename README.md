# Duo Designs — Customer App

## Project Overview
Duo Designs Customer App is a custom print e-commerce platform built for the Indian market. It allows users to browse pre-made designs, upload custom designs for printing (DTF), manage their cart, calculate GST based on delivery state, and securely checkout using Razorpay (prepaid only).

## Tech Stack
- **Framework:** React 18 (Vite)
- **Routing:** React Router v6
- **Styling:** Tailwind CSS (v4)
- **State Management:** Zustand (Persisted)
- **Data Fetching:** Axios + React Query
- **Forms:** React Hook Form
- **Notifications:** React Hot Toast

## Folder Structure
```
src/
├── api/          # Axios instance and API calls
├── components/   # Reusable UI and Layout components
├── constants/    # Global constants (Routes)
├── pages/        # Route components (Home, Shop, Cart, etc.)
├── store/        # Zustand stores (Auth, Cart)
├── styles/       # Global CSS and Tailwind directives
├── utils/        # Utility functions (GST calc, etc.)
├── App.jsx       # App entry point, routing setup
└── main.jsx      # React DOM rendering, providers setup
```

## Getting Started
1. Clone the repository
2. Run `npm install`
3. Configure your `.env` file (see below)
4. Run `npm run dev` to start the development server
5. Run `npm run build` to create a production-ready bundle

## Environment Variables
Create a `.env` file in the root directory based on `.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY=rzp_test_yourkeyhere
```

## Available Scripts
- `npm run dev` - Starts the Vite dev server
- `npm run build` - Builds the app for production
- `npm run preview` - Locally preview the production build

## Page List
- `/` - Home
- `/category` - Shop/Category
- `/product` - Product Detail
- `/cart` - Cart & Checkout
- `/login` - Login / Signup
- `/account` - My Account Hub
- `/track` - Order Tracking
- `/offers` - Offers & Coupons
- `/help` - Help & Policies
- `/order-success` - Order Success Confirmation
- `/*` - 404 Not Found

## Component List
- `Header` - Main navigation bar
- `Footer` - Footer links and information
- `ProtectedRoute` - Wrapper for pages requiring authentication
- *(More UI components to be added: ProductCard, OTPInput)*

## State Management Guide
The app uses Zustand for global state, which is automatically persisted to `localStorage`.
- `authStore`: Manages the active `user`, JWT `token`, and `logout` actions.
- `cartStore`: Manages cart items, quantities, applied coupons, shipping charges, and GST calculations dynamically based on state.

## API Integration Guide
Axios is configured with interceptors to automatically attach the JWT token to outgoing requests and handle 401 Unauthorized errors by clearing the auth store and redirecting to the login page.

## GST Calculation Logic
GST applies dynamically based on the delivery state. The default seller state is Karnataka.
- **Intrastate (Karnataka to Karnataka):** Calculates 9% CGST and 9% SGST.
- **Interstate (Karnataka to Other States):** Calculates 18% IGST.

## Design System
- **Fonts:** Barlow (Body/UI elements), Bebas Neue (Headings), Barlow Condensed.
- **Colors:**
  - Black: `#0a0a0a`
  - White: `#f5f5f0`
  - Accent: `#e8ff3b` (Neon Yellow)
  - Colors are managed via CSS variables in `src/styles/globals.css`.

## Deployment Guide
1. Ensure all environment variables are correctly set in the deployment platform (e.g., Vercel, Netlify).
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. Ensure SPA routing is configured (rewrite all requests to `/index.html`).
