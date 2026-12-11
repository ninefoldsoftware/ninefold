# Ninefold Website

A minimal, static showcase website for **Ninefold** — a business that builds **lead generation solutions**. Built for hosting on **GitHub Pages**.

## What's included

- `index.html` — Main page structure (includes a lead enquiry form at the top)
- `styles.css` — Site styling
- `script.js` — Applies config values to the page and handles the enquiry form
- `config.js` — **Your customization file** (branding, contact info, text, form settings)
- `assets/` — Place your logo and favicon here

## Customize the site

Edit **`config.js`** to update the site. This is the only file you need to touch for most changes.

### Logo hook

1. Add your logo file to `assets/` (for example `assets/logo.png`).
2. In `config.js`, set:

```js
logo: {
  src: "assets/logo.png",
  alt: "Ninefold logo",
  width: 140
},
```

Leave `src` as `""` to show the text name instead.

### Favicon hook

1. Add your favicon to `assets/` (for example `assets/favicon.png`).
2. In `config.js`, set:

```js
favicon: "assets/favicon.png",
```

### Contact details

Update the `contact` section in `config.js`:

```js
contact: {
  phone: "YOUR_PHONE_NUMBER",
  phoneDisplay: "+91 XXXXX XXXXX",
  whatsapp: "91XXXXXXXXXX", // international format, no + or spaces
  whatsappMessage: "Hi, I'm interested in lead generation solutions for my business.",
  email: "your-email@example.com",
  ctaMessage: "Ready to get more leads? Let's talk.",
},
```

### Lead enquiry form (top of page)

The hero includes a simple query/enquiry form. Configure it in `config.js` under `queryForm`.

- **Default (no backend, static-friendly):** leave `endpoint` as `""`. The form will open the visitor's email app with a prefilled message to `contact.email` (a simple mailto-based flow).
- **Collect submissions automatically (recommended for real lead capture):** set `queryForm.endpoint` to a form endpoint that accepts POST requests (JSON). This works with static-form services such as Formspree/Getform/Basin, or your own open-source/self-hosted form handler. When an endpoint is set, the site submits via `fetch()` and shows a success/error message.

Example:

```js
queryForm: {
  enabled: true,
  endpoint: "https://formspree.io/f/yourFormId",
}
```

### Other editable content

`config.js` also controls:

- Site name and tagline
- Hero eyebrow/headline/subheadline and button labels
- Contact options (Call / WhatsApp) and WhatsApp prefilled message
- Services cards
- Footer note

## Run locally

Just open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Push this folder to a **public GitHub repository**.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then save.
5. GitHub will publish your site at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- Contact details are stored in `config.js` (not hardcoded in `index.html`) so you can manage them in one place.
- This is a fully static site (no build step, no dependencies).
- The enquiry form works on static hosting: it uses `mailto` by default, or a configurable POST endpoint for real submission capture.
