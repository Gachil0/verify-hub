# Verify Hub

**Find it. Verify it. Trust it.**

A static frontend prototype of a Nigerian services marketplace. Built with **HTML5 and CSS3 only** — no JavaScript, no frameworks, no backend.

Verify Hub helps people discover, compare, and connect with service providers. The product idea is trust: clearer profiles, readable verification badges, reviews, and portfolios so customers can make a more informed hiring decision.

This website is a visual prototype. Forms do not submit data. Statistics, providers, and reviews are demo content.

---

## Open the site

Open `index.html` in a browser, or serve the folder locally:

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

Then visit `http://localhost:8080`.

---

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Homepage — search, trust stats, services, how it works, featured providers |
| `services.html` | Provider search with visual filters and sorting |
| `providers.html` | Featured provider directory |
| `provider-profile.html` | Full profile, services, areas, verification, portfolio, reviews |
| `categories.html` | All service categories |
| `locations.html` | Nigerian cities and Lagos areas |
| `how-it-works.html` | Three-step flow and verification explanation |
| `become-provider.html` | Provider marketing page and registration form |
| `dashboard.html` | Customer dashboard |
| `provider-dashboard.html` | Provider dashboard |
| `admin-dashboard.html` | Admin / operations dashboard |
| `about.html` | Company story |
| `contact.html` | Contact form |
| `login.html` / `signup.html` | Auth screens (visual only) |
| `privacy.html` / `terms.html` | Placeholder legal pages |

---

## Folder structure

```text
├── index.html
├── css/
│   ├── style.css          Design tokens, layout, chrome
│   ├── components.css     Buttons, cards, badges, forms, tables
│   └── responsive.css     320 / 375 / 768 / 1024 / 1440
├── images/
│   ├── logo/
│   ├── providers/
│   ├── services/
│   └── portfolio/
└── README.md
```

---

## Design system

CSS custom properties in `css/style.css` control colour, spacing, radius, shadow, and type.

- **Primary:** deep navy
- **Verified / success:** green
- **Surfaces:** white and light gray
- **Type:** Plus Jakarta Sans (Google Fonts), with system-font fallback

Mobile navigation uses a CSS checkbox pattern. No JavaScript.

---

## Trust copy

Verification badges mean platform checks (identity, phone, business, professional information). They do **not** mean government approval, licensing, certification, or guaranteed service quality.

Replace demo statistics (5,000+ providers, 20,000+ customers, and similar) when live data exists.

---

## Replacing demo content

- Provider names, photos, and reviews live in the HTML pages.
- SVG portraits are in `images/providers/`.
- Portfolio illustrations are in `images/portfolio/`.
- Logo: `images/logo/logo.svg`.

---

## Browser support

Modern evergreen browsers. Layout uses Flexbox, Grid, sticky positioning, and `:has()` for gallery polish.
