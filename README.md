# Amila Asiri — Premium Web Developer Portfolio

A stunning, futuristic, fully responsive personal portfolio built with **pure HTML5, CSS3 and Vanilla JavaScript** — no frameworks.

## ✨ Features

- 🎨 Premium dark theme (deep black `#080810` + neon purple `#A855F7`) with full **light mode** toggle, saved to `localStorage`
- ⌨️ Animated **typing effect** in the hero
- 🖱️ Custom cursor, 3D card tilt, floating particle canvas, glowing orbs
- 📊 Animated skill bars, stat counters and scroll-reveal animations
- 🗂️ Project gallery with **live category filtering**
- 📧 Contact form with full frontend validation + success/error messages (backend-ready)
- 📱 Fully responsive with animated mobile menu
- ♿ Accessibility: semantic HTML, focus styles, `prefers-reduced-motion` support
- 🔝 Scroll progress bar, back-to-top button, loading screen, scroll-spy nav

## 📁 Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── profile.jpg
└── README.md
```

## 🚀 Run it

No build step. Either:

- Double-click `index.html`, **or**
- Serve locally: `npx serve portfolio` or `python -m http.server` inside the folder.

## ✏️ Easy to customize

| What                | Where                                             |
|---------------------|---------------------------------------------------|
| Name / title / bio  | `index.html` — hero & about sections              |
| Skill percentages   | `index.html` — `data-percent="XX"` on `.skill__fill` |
| Stats counters      | `index.html` — `data-count="XX"` attributes       |
| Projects            | `index.html` — `.project-card` blocks (title, text, links, `data-category`) |
| Contact info        | `index.html` — contact section items              |
| Colors / theme      | `css/style.css` — `:root` CSS variables           |
| Typing phrases      | `js/script.js` — `phrases` array                  |
| CV download         | `js/script.js` — section 16, point to your PDF    |

> Replace `images/profile.jpg` with a real photo (same filename works instantly).

## 🔗 Backend-ready contact form

The form in `js/script.js` (section 15) is a simulated send. To connect a real backend or EmailJS, replace the `setTimeout` block with a `fetch()` call to your endpoint.

---
© 2026 Amila Asiri. All Rights Reserved.
