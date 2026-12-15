# Spider-Man Developer Portfolio

## Live Demo

- **Live Portfolio:** https://spider-nine-ecru.vercel.app/
- **Main Repository:** https://github.com/Nilavan18/codealpha_tasks
- **Task 3 Folder:** https://github.com/Nilavan18/codealpha_tasks/tree/main/Task3_Portfolio

## 1. Project Overview

This is a personal developer portfolio featuring a Spider-Man-inspired cinematic dark interface, built as part of the CodeAlpha internship tasks (`Task3_Portfolio`). The codebase has been restructured from a single-file page into clean, separate HTML, CSS, and JavaScript files while preserving the original design, layout, content, and interactive behavior.

## 2. Features

- **Interactive Spider-Web Canvas:** Mouse-reactive particle web animation rendered on an HTML5 `<canvas>`.
- **Fixed Glassmorphic Header:** Navigation links with smooth anchor scrolling (`Home`, `Bio`, `Tech Stack`, `Projects`, `Certifications`, `Contact`) and a `Get Resume` button.
- **Hero Section & HUD Profile Card:** Intro headline, action buttons (`View Projects`, `Get in Touch`), and a floating code-styled developer profile card (`nilavan_profile.ts`).
- **About Section:** Personal introduction alongside CGPA and project count summary cards.
- **Dynamic Tech Stack, Projects & Certifications:** Sections populated via JavaScript arrays (`skillsData`, `projectsData`, `certificatesData`).
- **Contact Form:** Form collecting name, email, optional phone number, and message, wired to a Google Apps Script endpoint.
- **Resume Download:** Client-side `.txt` resume download (`Nilavan_Resume.txt`) triggered from the navbar button.

## 3. Technologies Used

- **HTML5** — Page structure and semantic sections
- **CSS3** — Custom properties, Flexbox, CSS Grid, glassmorphism (`backdrop-filter`), responsive media query, and keyframe animations
- **JavaScript (ES6+)** — DOM rendering, canvas particle animation, form submission via `fetch`, and client-side resume download
- **Google Fonts** — `Plus Jakarta Sans` and `Fira Code` (loaded externally via Google Fonts CSS)
- **Google Apps Script** — External form submission endpoint (`GOOGLE_APPS_SCRIPT_URL`)

## 4. Project Structure

```text
Task3_Portfolio/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 5. How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Nilavan18/codealpha_tasks.git
   ```
2. Navigate to the `Task3_Portfolio` folder:
   ```bash
   cd codealpha_tasks/Task3_Portfolio
   ```
3. Open `index.html` directly in a web browser, or launch it using a local development server (such as the VS Code Live Server extension).
4. View the portfolio in your browser.

> **Note:** `Plus Jakarta Sans` and `Fira Code` fonts are loaded from Google Fonts, and the contact form posts to an external Google Apps Script URL, so an internet connection is required for external font loading and form submission.

## 6. Design

- **Dark Cinematic Interface:** Deep obsidian background (`#05070a`) paired with translucent dark-navy cards.
- **Red & Blue Neon Lighting:** Spider-Man-inspired `#ff003c` red and `#00d2ff` cyan/blue accents with glow shadows and `#ffe600` highlights.
- **Glassmorphism:** Frosted translucent panels using `backdrop-filter: blur(...)` across the navbar, HUD card, and content cards.
- **Spider-Web Visual Effects:** Animated floating spider emblem, spider-sense pulse animations, and interactive web-like particle connections on `<canvas>`.

## 7. Author

- **Name:** M. Nilavan
- **Degree:** B.Tech Information Technology

## 8. GitHub Repository

- **Main Repository:** https://github.com/Nilavan18/codealpha_tasks
- **Task 3 Folder:** https://github.com/Nilavan18/codealpha_tasks/tree/main/Task3_Portfolio
