# OFFMODE — React fashion store

## Start on Mac / Windows
Install Node.js 22.13+ (22 LTS recommended). Open this folder in VS Code.

```sh
npm install
npm run dev
```
Open http://localhost:5173. Node API runs on port 3001, SQLite database is created automatically. No XAMPP required.

Create your own admin after starting the server once:
```sh
node setup-admin.js admin@example.com "replace-with-your-own-long-password"
```
Open http://localhost:5173/admin.html. POS is /pos.html.

Production: `npm run build` then `npm start`, open http://localhost:3001. Host on a Node-compatible service with persistent writable disk; static hosting alone cannot run the backend.

150 seeded demo SKUs, six categories, 30 added studio variants. Images use the original remote Unsplash URLs (reused across variants; internet required). Men/women edits retain the original demo grouping logic, not verified gender metadata. Customer registration, cart, wishlist, checkout, order history, admin inventory/account/order management, CSV export and barcode POS are included. Checkout and manual UPI POS are demonstrations, not a payment gateway. Contact/newsletter are demo feedback only. No real customer data or credentials included. The original visual CSS and editorial sections are retained; the admin layout and interactive UI have been rewritten, so pixel-identical rendering is not guaranteed. Navigation uses Vite multi-page JSX entry points, not React Router. 

Verification: Node syntax and fresh product API checked (150 unique SKUs). Frontend dependencies could not be installed in the preparation environment, so build/browser and full checkout tests are still required. Do not use with real customers without a security review.

## Billing upgrade
Use coupon OFF10 for 10% off. Checkout payment methods are simulations; no gateway or payment QR is connected. POS records manual payment method; split is a label only. Invoice shows product images and Code 39 invoice barcode; use browser Print / Save PDF. Tax is not calculated separately; not a statutory GST invoice. Existing database is migrated automatically. Browser testing required.
