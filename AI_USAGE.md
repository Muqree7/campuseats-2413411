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