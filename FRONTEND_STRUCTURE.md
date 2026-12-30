# Frontend maintenance guide

This is a Next.js Pages Router application. The catch-all route keeps one session and cart mounted across client-side navigation.

| Directory | Responsibility |
| --- | --- |
| `pages/` | `_app.tsx` loads CSS, navigation events, hover prefetch and the progress indicator. `[[...route]].tsx` selects a screen and handles loading, access checks and overlays. |
| `screens/customer/` | Home, shop, product details, checkout, sign-in, account panels, orders and information pages |
| `screens/admin/` | `AdminPage.tsx` selects products, categories, inventory, orders, customers, promotions, community, sales or settings |
| `layouts/` | Shared customer, account and admin shells |
| `components/` | Navigation, homepage sections, products, cart, orders, admin controls and reusable UI |
| `hooks/` | Store bootstrap, session actions, cart writes, catalog filtering, checkout, order refresh and admin mutations |
| `services/` | JSON transport, session and customer requests, admin calls, image uploads and payment integration |
| `utils/`, `constants/` | Money, images, forms, order formatting, product ranking, reveal animations and admin navigation |
| `public/` | Static images and other public assets |

## Navigation and footer

Edit the link list, active state and mobile menu in `components/navigation/Navbar.tsx`. Check both the desktop links and the collapsed menu. The regular footer lives in `components/navigation/Footer.tsx`. `layouts/CustomerLayout.tsx` controls the compact footer on cart and product pages and the secure checkout header. Sign-in uses the customer shell. Signed-in account panels use `AccountLayout.tsx`.

## Homepage and product cards

Reorder sections in `screens/customer/HomePage.tsx`. Each component in `components/home/` owns one section. Edit carousel timing and controls in `HeroSection.tsx`, seasonal offers in `PromotionalBanner.tsx`, and category artwork in `CategoriesSection.tsx`. Keep anchor IDs such as `our-story` and `all-products` stable.

`BestSellingProducts`, `FeaturedProducts` and `NewArrivals` use `highlightedProducts` in `utils/products.ts`. The shared `components/products/ProductGrid.tsx` renders `ProductCard.tsx`. Change image, price, badge, rating and actions there. Check both the homepage and shop variants. Bundles have their own savings markup in `BundlesSection.tsx`.

`AllProductsSection` uses the same shop screen with the home flag. Edit sorting, filtering and page size in `hooks/useCatalog.ts`. The homepage expands in groups of four. The shop displays six per page. Search and paging controls are in `components/ui/`.

## Add a page

1. Create a component under `screens/customer/` accepting `{ ctx }`. For a text-only page, add a title and copy to `InformationPage.tsx`.
2. Add the route to the switch in `pages/[[...route]].tsx`. Use `ctx.slug` for the second URL segment and `ctx.params` for query parameters. Follow the dynamic imports for larger screens and update hover prefetch in `_app.tsx` when appropriate.
3. Link to the route. Check direct loading, browser back, mobile width, active navigation and guest access. Keep shared navigation in the layout.

## API calls, cart and orders

Use `api(path, data?, method?)` in `services/api.ts` with a path such as `"orders"`. The client adds the API prefix and write header. Add reusable requests to the appropriate service and call them from a hook or a short event handler. Use `ctx.run` for serialized submissions, `ctx.toast` for feedback and `ctx.refreshSession()` or `ctx.refreshStore()` after changes. See [API documentation](API_DOCUMENTATION.md).

`hooks/useStore.ts` assembles `ctx`. `useCart.ts` serializes whole-cart writes. `services/session.ts` merges guest items after sign-in. `components/cart/CartDrawer.tsx` renders shared line items in the existing cart page and checkout summary. The cart link still opens `/cart`. Order polling lives in `useOrders.ts`. Edit the badge, timeline and details in `components/orders/`.

## Admin and styles

Change sidebar links and filter choices in `constants/admin.ts`. Edit `components/admin/AdminSidebar.tsx`, `AdminHeader.tsx` and `layouts/AdminLayout.tsx` for the shell. Add modules to `screens/admin/AdminPage.tsx`. Reuse `Listing`, `AdminData`, and `ProductEditor` where appropriate. `useAdmin.ts` owns save, delete, panel state and refresh. The server enforces permissions.

Use `style.css` for shared styles and motion, `tailwind.config.js` for tokens and scanned directories, and `utils/reveal.ts` for scroll reveals. Run `npm run build` from the root. See the [README](README.md) for browser checks.
