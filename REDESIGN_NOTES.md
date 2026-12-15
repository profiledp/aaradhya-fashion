# Aaradhya Mart — Redesign Update

## What changed
- Added `redesign.css`, a shared premium Royal Blue + Gold visual layer for all 14 HTML pages.
- Updated shared headers, buttons, product cards, search/filter controls, content cards, forms, checkout surfaces, admin panels, footer and mobile navigation styling.
- Added responsive layout refinements for tablet and mobile screens, including a two-column mobile product grid.
- Updated public-facing A-Print labels to **Printing Services**. The internal `store=A-Print` checkout identifier remains unchanged so existing order routing and legacy records are not silently changed.
- Updated PWA theme/background colours and service-worker cache version (`v5`); added the redesign stylesheet to the core cache assets.

## Intentionally preserved
- Existing HTML page names and routes.
- Existing Firebase project configuration and client-side integration.
- Existing cart/localStorage keys and cart item structure.
- Existing checkout and order creation flow.
- Existing order IDs, tracking collections and customer order storage.
- Existing admin login, product/order management and dashboard JavaScript.
- Existing product data, icons and PWA manifest structure.

## Checks performed
- All 14 HTML pages reference the new stylesheet and local stylesheet references resolve.
- JavaScript syntax checks passed for shared scripts and inline scripts extracted from the HTML pages.
- CSS parser check passed with no syntax errors.

## Important production checks still required
- The uploaded ZIP did not include Firestore Security Rules or Firebase Storage Rules. These must be reviewed in Firebase Console before the redesigned site is treated as production-secure.
- Confirm that unauthenticated customers cannot read all orders, alter stock/prices/order statuses, or access another customer's personal details.
- Verify order tracking access controls and review submission permissions.
- Test a real checkout and admin workflow against the live Firebase project, including stock updates, payment handling, coupons and order status changes.
- The ZIP source review cannot confirm live Firebase rules, payment gateway behaviour, domain configuration or hosting headers.

## Deployment
Upload the contents of this ZIP to the existing website repository, preserving the current folder structure. Do not delete the original repository backup until the live site has been tested on desktop and mobile.
