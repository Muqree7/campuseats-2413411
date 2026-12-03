# Week 1 reflection
1. What is the difference between building a UI imperatively (plain DOM code) and
declaratively (React)?

Imperative UI means we tell the browser step by step what to do using DOM code. Declarative UI in React lets us describe what we want the page to look like, and React handles the updates for us.

2. Why must a component name start with a capital letter?

Component names start with a capital letter so React knows it is a custom component, not a normal HTML element. For example, <Header /> is a component, while <div> is an HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?

<>...</> lets us group several elements together without adding an extra <div>. This keeps the HTML structure cleaner when we don't actually need another element.

4. Name one benefit of splitting the UI into small components.

Splitting the UI into smaller components makes the code easier to read and manage. It also lets us reuse the same component in different parts of the website.

# Week 2 Reflection
Tools: GitHub website, branch dropdown, and pull requests.

What I asked: I asked which branch contained your latest code and whether main had it.

What I kept or changed: I kept your existing master code and suggested copying files into main through GitHub.

One thing the AI got wrong: I assumed the branches had unrelated histories without verifying why GitHub said there was nothing to compare. 

## Week 6

### 1. Order placement to live Orders page
When the user clicks **Place order** on the checkout form, `handlePlaceOrder` in `CartPage.jsx` runs and calls `placeOrders(user, cart, details)` from `src/services/orders.js`. Inside `placeOrders`, the cart items are grouped by `vendorId` using a `Map`, and a Firestore `writeBatch` creates one new order document per vendor in the top-level `orders` collection with `status: 'Received'` and `createdAt: serverTimestamp()`. Once `batch.commit()` finishes, `clearCart()` empties the local cart state and `navigate('/orders')` redirects the user to `/orders`. On `OrdersPage`, `useMyOrders` calls `subscribeToMyOrders(uid, ...)`, which sets up a live Firestore `onSnapshot` listener querying `orders` where `studentUid == uid`. Whenever a new order is added or an existing order changes in Firestore, `onSnapshot` fires automatically and calls `setOrders(data)` inside the hook, so `OrdersPage` never needs to call `setOrders` manually.

### 2. Orders collection shape and copied fields
`orders` is stored as a top-level collection rather than nested inside a user or vendor document so that both the student (filtering by `studentUid`) and the vendor (filtering by `vendorId`) can query their relevant orders directly from one place. Each order document copies `vendorName` as well as each item's `name` and `price` at checkout time instead of only storing IDs because menu items can be renamed, repriced, or deleted later by a vendor. Storing a snapshot of the item names and prices ensures past receipts and order totals stay accurate even if the vendor updates their menu afterward.

### 3. Personal feature: Filter by category
For my personal feature (Filter by category), the app reads from the Firestore subcollection path `vendors/{vendorId}/menu` and filters using the `category` string field on each menu document. When a category other than `'All'` is selected on `VendorPage`, `useVendor(id, activeCategory)` passes that category into `subscribeToMenu`, which builds the filtered Firestore query with:

const q = category && category !== 'All'
  ? query(menuRef, where('category', '==', category))
  : menuRef

  ## Week 7 — Roles, Vendor Dashboard, and Firestore Security Rules

1. **Why client-side route guards (`RoleRoute`) are not enough on their own:**
   Hiding a link in `Header.jsx` or redirecting inside `RoleRoute.jsx` only controls what the React UI renders in the browser. Any user with our public Firebase config could still call Firestore directly from the browser console or a custom script. Real authorization has to live in `firestore.rules` on the server so unauthorized reads and writes are rejected regardless of what the client sends.

2. **How `vendorOwnerUid` connects orders to the vendor dashboard:**
   Because each vendor document stores `ownerUid` (the Firebase Auth UID of the approved vendor), `VendorPage` attaches `vendorOwnerUid` to menu items and `placeOrders` saves it on every order document. This lets `subscribeToVendorOrders` query `where('vendorOwnerUid', '==', ownerUid)` directly and lets `firestore.rules` verify `resource.data.vendorOwnerUid == request.auth.uid` without extra lookups during order updates.

3. **How Firestore rules enforce state transitions on `/orders/{orderId}`:**
   - **Create:** Only the signed-in student (`studentUid == request.auth.uid`) can create an order, and its initial `status` must be `'Received'`.
   - **Vendor update:** Only the matching `vendorOwnerUid` can update the order, and `diff(resource.data).affectedKeys().hasOnly(['status'])` ensures the vendor cannot alter items, prices, or the student's details.
   - **Student update & delete:** A student can only edit `pickupTime` or cancel (`delete`) their own order while `status == 'Received'`. Once the vendor moves the order to `'Preparing'`, `'Ready'`, or `'Collected'`, student edits and cancellations are denied.

4. **Security check for personal feature (Filter by category):**
   Menu item categories are stored on `vendors/{vendorId}/menu/{itemId}` and managed through `MenuManager` on the vendor dashboard. In `firestore.rules`, `create` and `update` on `/menu/{itemId}` are restricted to the vendor owner (`vendorOwner(vendorId) == request.auth.uid`) or an admin, and require `category` to be a non-empty string. Testing an `update` on `category` as a student UID in the Rules Playground confirms the request is denied.

   ## Week 8 — Performance, Testing, and Deployment

1. **Tests (4.1):**
   - **`src/__tests__/validation.test.js`:** Checks that `validateCheckout` returns clear error messages for missing customer names, invalid pickup times, or empty carts while returning no errors for valid inputs. This catches regressions where malformed or incomplete order data could bypass client validation and reach Firestore.
   - **`src/__tests__/MenuItemCard.test.jsx`:** Checks that the item name and `RM` price formatted to two decimal places (`RM 7.50`) render properly, clicking `Add to cart` calls `onAdd` with the item object, and setting `available: false` renders a disabled `Sold out` button. This catches broken currency formatting, dead click handlers, or users being able to add out-of-stock items to their cart.
   - **`src/__tests__/ProtectedRoute.test.jsx`:** Mocks `useAuth` to verify that an unauthenticated guest (`user: null`) visiting `/orders` is redirected to `/login`, whereas a signed-in user (`uid: 'u1'`) sees the protected page. This catches route-guard regressions that could either expose private routes to guests or trap signed-in users on the login screen.
   - **`src/__tests__/features.test.js`:** Checks that `filterByCategory` returns all items when `'All'` or empty input is passed, filters matching categories case-insensitively, and isolates saved preferences under `ce-category-<uid>` (falling back to `ce-category-guest`). This catches case-sensitivity filtering bugs or one user's saved category preference leaking into another account.

2. **Deployment (4.2):**
   - **Steps run:** Logged in with `firebase login`, initialized Hosting (`firebase init hosting`) targeting `campuseats-2413411` with `dist` as the public directory, configured the SPA rewrite and `"firestore": { "rules": "firestore.rules" }` in `firebase.json`, added `"deploy": "npm run build && firebase deploy"` to `package.json`, and deployed via `npm run deploy`.
   - **Live URL:** `https://campuseats-2413411.web.app`
   - **Problem hit & fix:** Navigating directly to or refreshing client-side routes like `/orders` or `/vendor/:id` returned a `404` because Firebase Hosting looked for a matching static file in `dist`. Adding `"rewrites": [{ "source": "**", "destination": "/index.html" }]` in `firebase.json` fixed this by routing all paths to `index.html` so React Router resolves the route cleanly.

3. **One thing I would change (4.4):**
   Looking back across Weeks 5–8, I would centralize the menu category list in a single shared module and write pure helper functions (`validation.js` and `features.js`) alongside Vitest unit tests as each feature is built rather than adding them at the end in Week 8. Hardcoding category arrays across components made updates easy to miss, whereas shared constants and early unit tests catch regressions immediately before deployment.