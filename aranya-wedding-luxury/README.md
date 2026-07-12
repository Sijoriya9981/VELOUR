# Aranya — Luxury Wedding Films & Photography

A cinematic, single-page React marketing site for a luxury wedding
photography & cinematography studio. Built with React 18, Tailwind CSS,
Framer Motion and Lenis for smooth scrolling.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.jsx                 — composes every section in order
  index.css                — Tailwind layers + all custom animation/utility CSS
  hooks/useSmoothScroll.js — Lenis smooth-scroll setup
  data/content.js           — all copy, services, gallery, packages, FAQs, reviews
  components/
    Loader.jsx              — cinematic loading screen
    CustomCursor.jsx         — magnetic custom cursor
    ScrollProgress.jsx        — top scroll progress bar
    Navbar.jsx                — sticky/transparent nav + mobile menu
    Hero.jsx                  — full-screen hero with the "veil reveal" signature
    Reveal.jsx                — shared scroll-reveal animation wrapper
    About.jsx                — editorial about + animated counters
    Services.jsx              — 8 service cards with hover reveal
    Gallery.jsx                — masonry gallery, filters, lightbox
    Stories.jsx                — alternating scroll storytelling
    WhyChooseUs.jsx            — differentiators grid
    Pricing.jsx                — 3-tier package presentation
    Reviews.jsx                 — testimonial carousel
    FAQ.jsx                     — accordion
    Booking.jsx                 — calendar + time slots + booking form
    ContactForm.jsx              — validated contact form
    MapSection.jsx                — Google Maps embed + studio details
    Instagram.jsx                 — marquee social gallery
    Footer.jsx
    WhatsAppButton.jsx / CallButton.jsx / BackToTop.jsx — floating actions
```

## Before you launch

1. **Replace placeholder imagery.** Every image currently points to Lorem
   Picsum (`https://picsum.photos/...`) so the project runs immediately
   with zero setup. Swap each URL in `src/data/content.js` and
   `Hero.jsx` / `About.jsx` for your own licensed, high-resolution wedding
   photography. Aspect ratios are noted next to each image.
2. **Update contact details** — phone, email and address appear in
   `ContactForm.jsx`, `MapSection.jsx`, `WhatsAppButton.jsx`,
   `CallButton.jsx` and `Footer.jsx`.
3. **Wire up form submission.** `Booking.jsx` and `ContactForm.jsx`
   currently simulate success locally. Connect them to your email
   service, CRM, or a serverless function endpoint.
4. **Google Maps** — the embed in `MapSection.jsx` uses a keyless
   `output=embed` URL for the address string. For production, consider
   a proper Google Maps JavaScript API key and pinned coordinates.
5. **Fonts** — Cormorant Garamond (display) and Manrope (body) load from
   Google Fonts in `index.html`.

## Design system

- **Palette:** ink `#0B0B0C`, ivory `#F5F0E6`, champagne `#C9A66B`,
  maroon `#4A1416`, blush `#E8D5C4`, smoke `#1A1917`.
- **Type:** Cormorant Garamond for display/headline moments, Manrope for
  body copy and UI labels.
- **Signature motif:** the "veil reveal" — a clip-path curtain lift used
  on the hero load and echoed in image reveal transitions throughout
  `index.css` (`.veil-curtain`, `.veil-mask`).

All custom animation and interaction CSS lives in one place —
`src/index.css` — separate from the component `.jsx` files as requested.
