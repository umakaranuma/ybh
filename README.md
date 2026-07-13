# Yarl Beach Hotel — Website

A modern, responsive website for **Yarl Beach Hotel** — a hotel, restaurant and
wedding / function-hall venue on Main Street, **Nelliady, Karaveddy, Jaffna, Sri Lanka**.

Built with **Next.js 14 (App Router)** and ready to deploy on **Vercel**.

## Features

- **6 pages:** Home, Rooms, Dining, Weddings & Events, Gallery, Contact
- Warm maroon-and-gold luxury theme (Cormorant Garamond + Poppins via `next/font`)
- Fully responsive with a mobile slide-in menu
- Scroll-reveal animations, animated stat counters, gallery lightbox
- Booking bar + enquiry form (front-end demo — see "Going live" below)
- Google Maps embed for the Nelliady location
- SEO metadata per page

## Project structure

```
yarl-beach-hotel/
├── app/
│   ├── layout.js            # fonts, Navbar, Footer, Effects
│   ├── globals.css          # full design system
│   ├── data.js              # ALL content + image URLs (edit here)
│   ├── page.js              # Home
│   ├── rooms/page.js
│   ├── dining/page.js
│   ├── events/page.js
│   ├── gallery/page.js
│   ├── contact/page.js
│   └── components/
│       ├── Navbar.js  Footer.js  Effects.js
│       ├── BookingBar.js  EnquiryForm.js  Gallery.js
├── public/images/           # drop the hotel's real photos here
├── next.config.mjs
└── package.json
```

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

## Deploy to Vercel

**Option A — Vercel dashboard (recommended)**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset auto-detects **Next.js** — no settings to change. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel          # first deploy (follow prompts)
vercel --prod   # production deploy
```

The app deploys with zero extra configuration.

## Using the hotel's real photos

All images are centralized in **`app/data.js`**. They currently point to matching
placeholder photos so the site looks complete on first deploy.

To use the real photos:
1. Add them to `public/images/` (see `public/images/README.txt`).
2. Replace the matching URL in `app/data.js`, e.g. `mandap: "/images/wedding-mandap.jpg"`.

## Going live — please update

Edit **`app/data.js`** (the `hotel` object) to confirm:

- **Phone numbers** — the current numbers are placeholders; add the hotel's real lines.
- **Emails** — update to the hotel's real addresses.
- **Room rates, menu prices, package pricing** — adjust to actual figures.
- **Map pin** — refine `mapQuery` to the exact location if needed.

The **booking bar** and **enquiry form** are front-end only (they simulate a
submission). Connect them to an email service (e.g. Resend, Formspree) or an API
route to actually receive enquiries — the handlers are in
`components/BookingBar.js` and `components/EnquiryForm.js`.
