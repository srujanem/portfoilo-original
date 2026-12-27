# Orbit — Interactive Space-Themed Developer Portfolio

A fast, zero-build, interactive developer portfolio with custom Canvas 3D graphics, glassmorphism UI, dark/light themes, and a matching printable resume — all powered by a single data file (`js/data.js`).

## Quick Start

- **Instant preview:** Double-click `index.html` in your browser (works directly over `file://` with zero build step!).
- **Local server (optional):** Run `python -m http.server 8000` inside `c:\portfolio` and visit `http://localhost:8000`.

## How to Make It Yours (60-Second Setup)

1. **Edit `js/data.js`** — Update your name, tagline, bio, skills, projects, timeline, certifications, coding metrics, testimonials, articles, email, and social links. Both `index.html` and `resume.html` update automatically.
2. **Swap images in `assets/images/`** — Replace `avatar.jpg` with your portrait and `project-*.jpg` with screenshots of your projects (16:9 recommended).
3. **Connect a real Contact Form (optional)** — Create a free endpoint on [Formspree](https://formspree.io) and paste the URL into `profile.formEndpoint` inside `js/data.js`.

## Project Structure

```text
c:\portfolio\
├── index.html          # Main interactive portfolio
├── resume.html         # Print/PDF-ready resume synced with js/data.js
├── css/
│   ├── styles.css      # Design tokens, dark/light themes, layout, hero & about
│   └── components.css  # Orbit skills, 3D tilt cards, timeline beam, heatmap, modals
├── js/
│   ├── data.js         # Single source of truth for all portfolio content
│   ├── graphics.js     # Parallax starfield, 3D wireframe planet, confetti engine
│   └── main.js         # UI rendering, orbit animations, scroll beam, modals & form
└── assets/images/      # Avatar & project showcase visuals
```

## Deploy for Free

- **GitHub Pages:** Push this folder to a GitHub repo and enable Pages from the `main` branch root.
- **Netlify / Vercel:** Drag and drop the `c:\portfolio` folder — zero build command needed.
