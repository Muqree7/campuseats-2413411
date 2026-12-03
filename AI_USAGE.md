# AI usage log

## Week 1

- **Tool(s):** ChatGPT / Gemini
- **What I asked for:** Help understanding and implementing the CampusEats Week 1 React components and JSX requirements.
- **What I kept, changed or rejected, and why:** I kept the basic component structure and JSX examples, but I customized the vendor and menu item information to match my own restaurant ("The View") and mahallah context.
- **One thing the AI got wrong and how I fixed it:** The AI initially generated static menu data with incorrect prop structures. I checked the code against the lab requirements and refactored the props to match the specified component signatures.

---

## Week 2

- **Tool(s):** ChatGPT / Gemini
- **What I asked for:** Guidance on state lifting, handling shopping cart interactions, and component composition in React.
- **What I kept, changed or rejected, and why:** I kept the recommended state structure for tracking cart line items (`{ item, qty }`) and view-switching logic, but adjusted styling to fit our project layout.
- **One thing the AI got wrong and how I fixed it:** The AI suggested using a third-party router (React Router) for view switching, which was beyond the scope of this phase. I rejected it and implemented a lightweight string state (`'menu' | 'cart' | 'done'`) in `App.jsx` instead.

---

## Week 3 (Including Personal Feature)

- **Tool(s):** Gemini
- **What I asked for:** Assistance with asynchronous data fetching (`useEffect`, `fetch`, `AbortController`), form validation logic, and implementing my assigned personal feature based on my matric number (`2413411`, ending in `1`: **Popular Items Filter & Badges**).
- **What I kept, changed or rejected, and why:** 
  - I kept the `fetch('/api/vendors.json')` setup with `AbortController` cleanup and retry mechanisms.
  - I kept the `showPopularOnly` filter state and `Popular ⭐` badge logic in `MenuList.jsx` to satisfy my personal feature requirement.
  - I initially received a countdown timer component (`DailySpecial.jsx`) meant for matric ending in 5 due to an initial mix-up; I rejected that and replaced it with the correct **Popular Items Filter and Badges** feature for my matric number ending in 1.
- **One thing the AI got wrong and how I fixed it:** The AI initialized `selectedVendorId` using `vendors[0].id` synchronously before fetching completed, which caused a runtime error (`Cannot read properties of undefined`). I fixed this by setting the initial state to `null` and updating `selectedVendorId` safely inside the `.then()` promise callback after data arrived.

---

## Week 4 (Including Personal Feature)

- **Tool(s):** Gemini
- **What I asked for:** Help setting up multi-page routing with React Router (`BrowserRouter`, `Routes`, `Route`, `useParams`, `useSearchParams`), refactoring cart state into `CartContext` / `CartProvider` with a custom `useCart` hook, persisting state with `useLocalStorage`, and implementing the Week 4 step for **Filter by category** (matric ending in `1`).
- **What I kept, changed or rejected, and why:**
  - I kept the `Layout` outlet wrapper, `CartProvider` context pattern, and URL search param (`?cat=...`) filtering in `VendorPage.jsx`.
  - I kept my existing category buttons (`All`, `Rice`, `Drinks`, `Fast Food`, `Noodles`) and custom styling in `Header.jsx` rather than letting generated examples overwrite my layout.
- **One thing the AI got wrong and how I fixed it:** The AI initially assumed `useCart()` returned an `items` array and calculated the badge count with `.reduce()`, whereas my `CartContext` exposes `count` directly. I fixed it by destructuring `{ count }` from `useCart()` in `Header.jsx`.

---

## Week 5 (Including Personal Feature)

- **Tool(s):** Gemini
- **What I asked for:** Step-by-step guidance on connecting CampusEats to Firebase Authentication, building `AuthContext`, `AuthProvider`, and `useAuth`, creating friendly auth error mappings, adding `LoginPage`, `RegisterPage`, and `ProtectedRoute` for `/cart` and `/orders`, and saving each user's preferred category (`ce-category-<uid>`) for my personal feature.
- **What I kept, changed or rejected, and why:**
  - I kept `AuthProvider` with `onAuthStateChanged` cleanup, `authErrors.js`, `ProtectedRoute` with `loading` check and `state={{ from: location.pathname }}`, and per-user category persistence via `useLocalStorage('ce-category-' + user.uid, 'All')`.
  - I rejected a generic `Header.jsx` rewrite that stripped my Week 4 CSS classes and merged only the signed-in greeting and `Log out` button into my existing `Header.jsx`.
- **One thing the AI got wrong and how I fixed it:** In `VendorPage.jsx`, the AI imported `useLocalStorage` as a default import (`import useLocalStorage from ...`), causing a `SyntaxError` because my hook uses a named export. I changed it to `import { useLocalStorage } from '../hooks/useLocalStorage.js'`.

# AI Usage Log — Lab 7 (Milestone 2)

## Tools Used
- **Assistant:** Gemini (interactive coding, debugging, and documentation support)
- **Environment:** VS Code, WSL Ubuntu, React + Vite, Firebase Authentication & Cloud Firestore

## How AI Was Used
1. **Vendor Orders & Dashboard Wiring:**
   - Updated `VendorPage.jsx` to attach `vendorOwnerUid` to menu items while keeping per-user category persistence (`ce-category-<uid>`) intact.
   - Built `DashboardPage.jsx`, `VendorOrders.jsx` (advancing order statuses across `Received`, `Preparing`, `Ready`, and `Collected`), and `MenuManager.jsx` (managing menu availability, deletion, item creation with `category`, and optional `photoUrl`).
   - Updated `MenuItemCard.jsx` to display `photoUrl` inside `.thumb` with a fallback to the first letter when no image or an invalid image URL is set.

2. **Firestore Security Rules & Debugging:**
   - Drafted and updated `firestore.rules` for `users`, `vendors`, `vendors/{vendorId}/menu/{itemId}`, and `orders`, including state transition checks for orders (`Received` initial status, vendor status-only updates, and student `pickupTime` updates/cancellations limited to `Received` orders).
   - Tightened `/menu/{itemId}` `create` and `update` rules to require a non-empty string `category` and restrict writes to the vendor owner or an admin, supporting the **Filter by category** feature.
   - Diagnosed `Missing or insufficient permissions` and missing vendor listings caused by `approved: true` not yet being set on existing vendor documents in Firestore.

3. **Rules Playground & Milestone 2 Evidence:**
   - Guided test setups in the Firebase Rules Playground for allowed reads (`fig-2-1-playgroundallowed.png`), denied student menu `price` updates (`fig-2-2-playgrounddenied.png`), and denied student `category` updates (`fig-3-2-feature-rule.png`), alongside vendor dashboard verification (`fig-1-3-vendordashboard.png`).

## Verification & Ownership
- All generated code and rule changes were reviewed against the `campuseats-2413411` codebase, published to Firestore, and verified manually in the app and Firebase Console Rules Playground before committing.

# AI Usage Log — Lab 8 (Milestone 2)

## Tools Used
- **Assistant:** Gemini (interactive coding, debugging, and documentation support)
- **Environment:** VS Code, PowerShell / WSL Ubuntu, React + Vite, Vitest + Testing Library, Firebase Authentication, Cloud Firestore & Firebase Hosting

## How AI Was Used
1. **Performance Optimizations & Component Testing (`Part B1 & B2`):**
   - Set up and structured unit and component tests across `src/__tests__/validation.test.js`, `src/__tests__/MenuItemCard.test.jsx`, `src/__tests__/ProtectedRoute.test.jsx`, and `src/__tests__/features.test.js`.
   - Diagnosed Vitest test execution errors (`ReferenceError: document is not defined` and missing `src/setupTests.js`), confirming `jsdom` configuration and setting up `src/setupTests.js` with `@testing-library/jest-dom/vitest` and per-test cleanup.

2. **Firebase Hosting Deployment & Personal Feature (`Part B3 & B4`):**
   - Walked through Firebase Hosting initialization (`firebase login`, `firebase init hosting`), `firebase.json` single-page app rewrite rules (`/**` -> `/index.html`) paired with `"firestore": { "rules": "firestore.rules" }`, and the `"deploy": "npm run build && firebase deploy"` script in `package.json`.
   - Refined `VendorPage.jsx` category filtering (`Filter by category`) with `useMemo`, active filter styling, `?cat=` URL synchronization, and per-user `localStorage` persistence (`ce-category-<uid>` with `ce-category-guest` fallback).

3. **Milestone 2 Documentation & Evidence:**
   - Formatted the Week 8 reflection sections (`4.1` Tests, `4.2` Deployment, and `4.4` One thing I would change) and walked through capturing `fig-4-1-testspassing.png`, `fig-1-2-live-url.png`, and `fig-4-2-hostingconsole.png`.

## Verification & Ownership
- All generated code, configuration, tests, and deployment steps were reviewed against the `campuseats-2413411` project (`https://campuseats-2413411.web.app`) and verified locally and on Firebase before committing.