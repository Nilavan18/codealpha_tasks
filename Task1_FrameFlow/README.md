# FrameFlow – Digital Photography Museum

A framework-free digital photography museum and interactive exhibition gallery built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. FrameFlow presents fourteen curated photographic plates across five thematic chapters in a calm, editorial Forest Green and Cream interface inspired by contemporary photography monographs.

---

## Live Demo

Explore the deployed exhibition online: **[FrameFlow – Live Exhibition](https://frameflow-six-theta.vercel.app/)**

- **Live Website:** [https://frameflow-six-theta.vercel.app/](https://frameflow-six-theta.vercel.app/)

---

## Project Overview

Rather than presenting photographs as a uniform grid of thumbnails, FrameFlow treats each work as an exhibition plate with chapter context, exhibition numbering (`EX. 01 / 14`), location details, curatorial captions, and photographer attribution. Visitors can browse by curatorial chapter or subject category, search across plate metadata, save favorites persistently in the browser, switch between dark and daylight gallery lighting, and inspect photographs inside a synchronized cinematic lightbox viewer.

The application runs entirely in the browser with zero build tools, frameworks, or runtime npm dependencies.

---

## Key Features

- **Editorial Hero & Featured Plate**: Introduces the exhibition (`Every Frame Tells a Story.`) alongside a clickable featured work (*Mountain Escape*) that opens directly in the lightbox.
- **Five Curatorial Chapters**: Filter plates by exhibition chapter (*Chapter 01 – The Game*, *Chapter 02 – Natural Wonders*, *Chapter 03 – Urban Geometry*, *Chapter 04 – Human Stories*, *Chapter 05 – Beyond Horizons*) with toggleable active states.
- **Category Filters & Live Count**: Switch across *All Plates*, *Cricket*, *Nature*, *Gaming*, *Architecture*, *People*, *Travel*, and *Favorites*, paired with an `aria-live` plate counter and quick view reset.
- **Real-Time Search**: Case-insensitive search across plate titles, categories, chapter titles, and locations, with a one-click clear button (`#clearSearch`) and empty-state recovery (`No Plates Found`).
- **Asymmetric Editorial Gallery Grid**: Multi-proportion 12-column desktop layout (`featured`, `portrait`, `landscape`, `square`, and `solo` variants), 2-column tablet rhythm, and 1-column mobile layout with `aspect-ratio` shimmer containers and fallback states for unavailable images.
- **Persistent Favorites List**: Toggle favorites on any card, monitor saved count via a live header badge on the *Favorites* button, view a dedicated *Favorites* gallery (including a `No Favorites Yet` empty state), and persist selections across reloads via `localStorage` (`frameflow_favorites`).
- **Cinematic Lightbox Viewer**:
  - Uses the active photograph simultaneously as a crisp `object-fit: contain` foreground frame and a blurred, scaled atmospheric backdrop (`#lightboxBackdropImage`) beneath a dark vignette scrim.
  - Displays plate counter (`01 / 14`), chapter, category, title, caption, location, and credit.
  - Supports Previous/Next buttons, Close button, backdrop-click dismissal, touch swipe navigation on mobile, keyboard controls (`ArrowLeft`, `ArrowRight`, `Escape`, and `Tab`/`Shift+Tab` focus trapping), loading spinner, error fallback, background scroll locking, and trigger focus restoration.
- **Dual Gallery Lighting Themes**: Switch between the default Forest Green + Cream palette with subtle misty pine backdrop (`assets/images/forest-bg.jpg`) and Daylight Cream + Forest Green mode (`light-mode`), persisted via `localStorage` (`frameflow_theme`).
- **Accessibility & Responsive Polish**: Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), descriptive `alt` text and ARIA attributes, sticky navigation with smooth scrolling and Back-to-Top button, `prefers-reduced-motion` support, and tested responsive layouts from `320px` mobile up to `1920px` desktop.

---

## Technologies Used

- **HTML5**: Semantic document structure, accessible form controls, and ARIA dialog/live-region attributes.
- **CSS3**: CSS Custom Properties (dark and light theme tokens), CSS Grid & Flexbox layouts, responsive media queries (`320px`–`1920px+`), `aspect-ratio`, CSS filters/backdrop blur, and reduced-motion media queries.
- **Vanilla JavaScript (ES6+)**: Modular DOM rendering (`DocumentFragment`), event delegation, filtering/search state management, keyboard focus management, touch swipe gestures, and `localStorage` persistence.
- **External Fonts & Assets**: *Playfair Display* and *DM Sans* via Google Fonts, plus curated photography from Wikimedia Commons and Unsplash.

---

## Project Folder Structure

```text
FrameFlow/
├── index.html
├── style.css
├── script.js
├── README.md
├── assets/
│   └── images/
│       └── forest-bg.jpg
└── screenshots/
    ├── home-dark.png
    ├── home-light.png
    ├── galery-dark.png
    ├── gallery-light.png
    ├── image-view.png
    └── mobile-view.png
```

---

## How to Run Locally

Because FrameFlow is a static client-side web application, no build step or package installation is required. Note that an active internet connection is required to load Google Fonts and the external Wikimedia Commons / Unsplash exhibition images.

### Option 1: Local Static Server (Recommended)

Serve the `FrameFlow` directory (containing `index.html`) using any lightweight static server:

- **Python**:
  ```bash
  cd FrameFlow
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.

- **Node.js (`serve`)**:
  ```bash
  cd FrameFlow
  npx serve .
  ```

- **VS Code**: Open the `FrameFlow` folder and launch `index.html` with the **Live Server** extension.

### Option 2: Open Directly

Double-click `FrameFlow/index.html` or open it directly in a modern web browser.

---

## Screenshots

### Home — Dark Mode (Forest Green & Cream)

![FrameFlow Home Dark Mode](screenshots/home-dark.png)

### Home — Light Mode (Daylight Cream)

![FrameFlow Home Light Mode](screenshots/home-light.png)

### Gallery Collection — Dark Mode

![FrameFlow Gallery Dark Mode](screenshots/galery-dark.png)

### Gallery Collection — Light Mode

![FrameFlow Gallery Light Mode](screenshots/gallery-light.png)

### Cinematic Lightbox Viewer

![FrameFlow Cinematic Lightbox View](screenshots/image-view.png)

### Mobile Responsive View

![FrameFlow Mobile View](screenshots/mobile-view.png)

---

## Image Credits and Attributions

All image attributions displayed in the gallery and About section correspond to the following sources:

- **Atmospheric Forest Backdrop** (`assets/images/forest-bg.jpg`): Misty pine forest photograph by *Vadim Sherbakov* (CC0, Wikimedia Commons).
- **Cricket Photography (Wikimedia Commons)**:
  - *Virat Kohli* (WACA Ground, Perth) — Photo: *Bahnfrend* (CC BY-SA 4.0)
  - *Rohit Sharma* (WACA Ground, Perth) — Photo: *Bahnfrend* (CC BY-SA 4.0)
  - *MS Dhoni* (Adelaide Oval, Australia) — Photo: *Blnguyen* (CC BY-SA 3.0)
- **Nature, Gaming, Architecture, People & Travel Plates**: Sourced from the *Unsplash* public photography archive (*Mountain Escape*, *Ocean Dreams*, *Forest Adventure*, *Gaming Setup*, *Gaming Arena*, *Modern Architecture*, *City Lights*, *Portrait Stories*, *Street Photography*, *Desert Journey*, and *Beautiful Streets*).
- **Typography**: *Playfair Display* and *DM Sans* served via Google Fonts.

---

## Browser Compatibility

FrameFlow uses standard modern web platform features (CSS Grid, CSS Custom Properties, `aspect-ratio`, `overflow: clip`, `backdrop-filter`, ES6+ syntax, and `localStorage`) and is compatible with current evergreen desktop and mobile browsers:

- **Microsoft Edge** (verified locally across `320×568` to `1920×1080` viewports)
- **Google Chrome**
- **Mozilla Firefox**
- **Apple Safari** (macOS / iOS)

*(Older legacy browsers such as Internet Explorer are not supported.)*

---

## Future Improvements

- **Local / Self-Hosted Plate Assets**: Bundle compressed WebP/AVIF plate derivatives locally with responsive `srcset` so the gallery works reliably offline and avoids third-party CDN latency.
- **External Data / CMS Feed**: Move exhibition chapter and plate metadata out of `script.js` into a standalone JSON file or lightweight headless CMS endpoint for easier curation updates.
- **Deep-Link URL State**: Sync active chapter, category filter, search query, and open lightbox plate with URL query parameters or hash routes so specific plates can be shared directly.
- **Lightbox Enhancements**: Add image zoom/pan inspection, keyboard shortcut hint overlay, and optional EXIF/camera details where available.
- **CSS Cleanup**: Remove legacy `.skeleton-*` utility styles in `style.css` if skeleton placeholder cards are not planned to return.
