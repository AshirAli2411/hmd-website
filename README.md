# HMD Technologies — company website

Static, multi-page website for HMD Technologies. No build step, no framework: plain HTML, CSS and JavaScript, ready for GitHub Pages and a custom domain.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Services |
| `work.html` | Portfolio (filterable project cards) |
| `hmd-container-app.html` | HMD Container App case study |
| `about.html` | About |
| `contact.html` | Contact form + FAQ |
| `404.html` | Not-found page |

## Where to change things

| What | File |
|---|---|
| Email, phone, WhatsApp, address, socials, live-demo link, form endpoint | `js/site.js` (the `SITE` object at the top) |
| Portfolio projects / cards | `js/projects.js` (the `PROJECTS` array) |
| Services list | `js/services.js` |
| Colours (white + cobalt #0047AB), fonts, spacing | `css/style.css` (variables at the top) |
| App screenshots | `assets/screens/*.webp` (taken from the ERP demo, Cobalt look) |

### Add a new project card

Open `js/projects.js` and replace one of the `status: 'soon'` slots (or add a new object):

```js
{
  id: 'HMDU 000002',            // container plate on the card
  title: 'My New Project',
  category: 'Web',              // ERP | Web | Mobile | Design (new ones become filter chips automatically)
  summary: 'One or two sentences about the project.',
  tags: ['React', 'Dashboard'],
  color: '#2a2a28',             // container colour
  link: 'my-new-project.html',  // case-study page, or '' for none
  status: 'live',               // live | building | soon
},
```

For a full case-study page, copy `hmd-container-app.html`, rename it and change the text.

### Contact form

The form works three ways, in this order, depending on what is filled in `js/site.js`:

1. `formEndpoint` set (e.g. a free [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) URL) → messages are sent straight to your inbox.
2. Otherwise `email` set → opens the visitor's email app with the message filled in.
3. Otherwise `whatsapp` set → opens WhatsApp with the message.

## Deploy on GitHub Pages with your domain

1. Push this repository to GitHub.
2. Repository **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
3. In **Settings → Pages → Custom domain**, enter your domain (e.g. `www.yourdomain.com`) and save. GitHub creates a `CNAME` file.
4. At your domain registrar, add DNS records:
   - `www` → **CNAME** → `<your-github-username>.github.io`
   - root domain (`@`) → **A** records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
5. Wait for DNS to update (minutes to a few hours), then tick **Enforce HTTPS**.

Any other static host (Netlify, Vercel, Cloudflare Pages, cPanel hosting) also works: upload the folder as-is.

## Related

- HMD Container App source: `AshirAli2411/HMD-ERP` (private).
