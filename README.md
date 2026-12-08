# Hearthaven — Modern Architectural Real Estate Website

Static, responsive real estate landing page built with pure HTML5, modular CSS, Tailwind CSS, Alpine.js, Three.js, Lenis Smooth Scroll, and GSAP ScrollTrigger. Zero build step required.

## Project Structure

```text
├── index.html          # Main semantic HTML5 page (7 sections + interactive modals)
├── css/
│   ├── tokens.css      # Design tokens (palette, fluid typography, spacing, radii)
│   ├── base.css        # Base reset, focus styles, reduced-motion & accessibility
│   └── components.css  # Architectural components, sliding navbar pill & breakpoints
├── js/
│   ├── data.js         # Properties, advisors, metrics, and FAQ datasets
│   ├── scene3d.js      # Interactive Three.js 3D architectural villa viewer
│   ├── animations.js   # Lenis smooth scroll & GSAP ScrollTrigger animations
│   └── app.js          # Alpine.js state controller (filters, modals, forms)
└── assets/
    └── images/         # Local architectural & advisor photography
```

## Features

- **Responsive Across All Screens:** Tuned from `320px` small phones up to `1920px+` monitors with zero horizontal overflow.
- **Interactive 3D Villa Showcase (Three.js):** Drag-to-orbit procedural modern timber residence with Daylight/Sunset toggle, spin pause, and per-property 3D presets.
- **Smooth Zero-Bounce Navigation:** Sliding GPU-accelerated navbar pill indicator paired with Lenis smooth scroll and scroll-spy locking.
- **Working Search, Filters & Modals:** Hero Buy/Rent/Sell filter, category pills with empty state, 30-year mortgage estimator, advisor carousel, FAQ categories, and validated consultation/newsletter forms.

## Deploy

Open `index.html` directly in a browser, drag-and-drop the files onto any static host (Netlify Drop, Cloudflare Pages, cPanel), or enable **GitHub Pages** (`Settings -> Pages -> Deploy from branch: main / (root)`).
