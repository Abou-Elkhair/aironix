# AIRONIX for Air Technology — Official Marketing & Engineering Portal

Bilingual (**Arabic RTL default** / **English LTR toggle**) marketing and engineering estimation platform for **AIRONIX for Air Technology** (`إيرونيكس لتكنولوجيا الهواء`), a New Cairo HVAC sheet-metal ductwork manufacturer fabricating to **SMACNA** and **ASHRAE** standards.

---

## Key Features

- **Full Bilingual AR (RTL) / EN (LTR)**: Single toggle in the sticky header dynamically flips `dir`, `lang`, fonts (`IBM Plex Sans Arabic` / `Inter`), copy, and Open Graph metadata while preserving Western numerals (`0-9`).
- **Live Factory Walkthrough Hero**: High-clarity factory production video (`webm` / `mp4` with `prefers-reduced-motion` support) paired with key manufacturing metrics.
- **Trust, Certifications & Partner Walls**: Verified ISO `9001` / `14001` / `45001`, `SMACNA`, `ASTM`, `ASHRAE` standards, `11` major clients/developers, `24` Tier-1 contracting partners, and `21` accredited consulting offices.
- **Categorized Product Portfolio (9 Product Lines)**: Filterable across Ductwork Systems, Specialty & Cladding, and Dampers & Outlets, with direct RFQ preselection and instant cost estimation links.
- **SMACNA Estimated Price Calculator**: Auto-picks SMACNA gauge from longest duct side (`<= 500 Pa` & `> 500 Pa`), renders a live SVG duct cross-section schematic, provides 1-click engineering presets, validates edge-case inputs, and generates a prefilled WhatsApp quote message.
- **Dark Industrial Projects Portfolio (31 National Projects)**: Live keyword search (by project, contractor, or consultant), sector filters with counts, 3 featured national highlights, clickable sector navigation from the Industries section, and one-click `"Request Similar Quote"` RFQ prefill.
- **Factory QC & Interactive SMACNA Gauge Finder**: Table switcher + live longest-side dimension lookup highlighting exact gauge rows.
- **Downloadable Technical PDFs**: Company Profile, SMACNA Thickness Schedules, and Dampers Catalogue ready in `public/downloads/`.

---

## Editing Copy, Prices, Products & Projects

All website text, pricing (`PRICE_PER_KG`), product specifications, SMACNA schedule rows, and project entries are centralized in **`src/data.js`** so updates can be made without modifying React components.

```js
// Example: updating material unit rates in src/data.js
export const PRICE_PER_KG = {
  galvanized: 95,
  black: 90,
  stainless: 220,
  aluminum: 240,
};
```

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** + **Tailwind CSS v4**
- **Lucide React** icons
- Built-in **Node.js `node:test`** unit tests via `tsx`

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run development server on http://localhost:3000
npm run dev

# Run calculator & validation unit tests
npm test

# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build
```

---

## Pushing to GitHub

1. Create a new empty repository on GitHub (do **not** initialize with README/gitignore on GitHub).
2. Review tracked files locally and push:

```bash
git status
git add .
git commit -m "feat: AIRONIX bilingual HVAC ductwork website with UI overhaul"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Company Contact

- **Address**: Villa 328, South Academy C, Street 90 North, Fifth Settlement, New Cairo, Egypt
- **Phone / WhatsApp**: `+20 112 368 6360`
- **Email**: `info@aironixeg.com`
- **Website**: `www.aironixeg.com`
