# HMD Technologies — company website

Live at **https://hmdtrade.co.uk** (GitHub Pages, custom domain in `CNAME`).

Static, built site (no build step needed here): HTML pages, `assets/css/site.css`, `assets/js/site.js` + lazy-loaded chunks in `assets/js/chunks/`, images in `assets/img/` and real HMD Container App screens in `assets/screens/`.

## Pages
Home · Solutions · Custom Software · ERP Systems · Industries · Case Studies (3) · HMD Container App · About · Contact · Services (Custom ERP, Mobile apps, Websites & portals) · Portfolio / Work · Privacy · Terms · Cookies · 404

## Contact form
`contact.html` → the `<form data-enquiry>` reads `data-endpoint` (Formspree / Web3Forms URL), `data-email` or `data-whatsapp`. None set yet, so the form only shows the enquiry to copy. Add one of them to connect it to an inbox.

## Deploy
Push to `main` → GitHub Pages publishes in 1–2 minutes. Keep the `CNAME` file.

## 14-day demo signup + lighter home (Dec 2026, branch `demo-signup`)
- `demo.html` (3 packages + signup form), `demo-verify.html` (email confirm), `assets/js/demo.js`, `assets/css/demo.css`.
  The form posts to the HMD ERP staging API (`data-api`, https://staging-erp.hmdtrade.co.uk); bot check = Cloudflare Turnstile
  (`data-sitekey` on the form = the real site key of the Turnstile widget "HMD demo signup", hostname hmdtrade.co.uk incl. www; its secret key goes only in the server .env as TURNSTILE_SECRET).
- Header on every page: Solutions · ERP Systems · Container App · Packages · Case Studies · Contact, "Log in" + "Start free demo".
- Home: removed the industry strip, positioning, ecosystem, outcomes, industry selector, process, tech and trust bands; added Packages.
- **Rollback**: branch `rollback/before-declutter` = the site before this change (commit 7f6e937). To go back:
  reset `main` to that branch and push.
