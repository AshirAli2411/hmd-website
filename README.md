# HMD Technologies — company website

Live at **https://hmdtrade.co.uk** (GitHub Pages, custom domain in `CNAME`).

Static, built site (no build step needed here): HTML pages, `assets/css/site.css`, `assets/js/site.js` + lazy-loaded chunks in `assets/js/chunks/`, images in `assets/img/` and real HMD Container App screens in `assets/screens/`.

## Pages
Home · Solutions · Custom Software · ERP Systems · Industries · Case Studies (3) · HMD Container App · About · Contact · Services (Custom ERP, Mobile apps, Websites & portals) · Portfolio / Work · Privacy · Terms · Cookies · 404

## Contact form
`contact.html` → the `<form data-enquiry>` reads `data-endpoint` (Formspree / Web3Forms URL), `data-email` or `data-whatsapp`. None set yet, so the form only shows the enquiry to copy. Add one of them to connect it to an inbox.

## Deploy
Push to `main` → GitHub Pages publishes in 1–2 minutes. Keep the `CNAME` file.
