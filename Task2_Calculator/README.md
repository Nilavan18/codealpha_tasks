# CALCORA – Smart Calculation Workspace

*Think. Calculate. Simplify.*

---

## Live Demo

- **Deployed Application**: [https://calcora-ecru.vercel.app/](https://calcora-ecru.vercel.app/)

---

## Project Overview

**CALCORA** is a responsive, accessible web calculation workspace built with vanilla HTML5, CSS3, and JavaScript. Designed with a clean productivity-tool aesthetic, it combines a 4×5 color-coded calculator keypad, a custom safe arithmetic expression parser (written without `eval()` or `Function()`), persistent calculation history, and dark/light theme customization.

---

## Key Features

- **Core Arithmetic & Precedence**: Evaluates addition (`+`), subtraction (`-`), multiplication (`×`), division (`÷`), and modulo (`%`) in multi-operator expressions following standard operator precedence (`*`, `/`, `%` before `+`, `-`).
- **Signed & Decimal Numbers**: Supports positive and negative numbers (including leading unary minus), decimal calculations, and quick double-zero (`00`) input.
- **Edit & Reset Controls**: Includes **AC** (Clear All) and **DEL** (Delete Last Character) for quick expression editing.
- **Safe Expression Engine**: Tokenizes and parses arithmetic expressions using a custom recursive-descent parser without `eval()` or `Function()`.
- **Input Validation & Error Recovery**: Prevents division/modulo by zero, multiple decimal points in a single number, consecutive binary operators, and incomplete expressions—displaying clear error feedback and allowing immediate recovery on the next input.
- **Full Keyboard Support**: Supports keyboard input for numbers, operators, decimals, `Enter`/`=`, `Backspace`, and `Escape` with synchronized keypad press feedback.
- **Accessible Interface**: Uses semantic HTML landmarks (`<header>`, `<main>`, `<aside>`), descriptive `aria-label` attributes, `aria-live="polite"` status and display updates, `tabular-nums` alignment, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- **Responsive Layout**: Tested across viewports from `320px` mobile to `1440px` desktop with zero horizontal overflow.

---

## Unique Features

- **Distinctive Product Workspace**: Branded **CALCORA** header and two-panel desktop workspace pairing the calculator with an interactive history panel.
- **Interactive Calculation History**: Automatically records valid calculations (latest first), persists up to 50 entries in `localStorage`, and lets users click any entry to reuse its result in the active calculation.
- **Persistent Dark & Light Themes**: One-click theme toggle using CSS custom properties that updates the workspace, display, keypad, borders, and history consistently and persists across page reloads.
- **Expression Preview & Micro-Feedback**: Displays the evaluated expression above the main result alongside subtle status badges (e.g., `Reused`, `History cleared`, or specific error reasons).

---

## Technologies Used

- **HTML5**: Semantic workspace structure, inline SVG branding/favicon, and ARIA accessibility attributes (`index.html`).
- **CSS3**: CSS custom properties for theming, CSS Grid 4×5 keypad and responsive workspace layout, transitions, and reduced-motion rules (`style.css`).
- **JavaScript (ES6+)**: Custom tokenizer and recursive-descent parser, `localStorage` persistence, event delegation, and keyboard synchronization (`script.js`).

---

## Project Structure

```text
Calculator/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── desktop-dark.png
    ├── desktop-light.png
    └── mobile-view.png
```

---

## Installation and Setup

No build tools, package managers, or external libraries are required.

### 1. Clone or Download
Download or clone the `Calculator` folder to your local machine.

### 2. Run Locally
- **Direct Browser Open**: Open `index.html` in any modern web browser.
- **Local HTTP Server (Optional)**:
  ```bash
  cd Calculator
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000` in your browser.

---

## How to Use

1. Enter numbers and operators using either the on-screen keypad or your keyboard.
2. Press `=` (or `Enter`) to evaluate the expression. Notice that multiplication/division/modulo are evaluated before addition/subtraction (for example, `2 + 3 × 4` evaluates to `14`).
3. View completed equations in the **History** panel on the right (or below the calculator on mobile).
4. Click any history item to reuse its result:
   - If the display is empty or just evaluated, the reused result starts a fresh input.
   - If your current expression ends with an operator (e.g., `5 +`), the reused result is appended cleanly.
5. Click **Clear** in the History panel to remove all saved entries, or toggle **Light Mode / Dark Mode** from the top header.

---

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `0` – `9` | Enter digits |
| `.` | Enter decimal point |
| `+` | Addition |
| `-` | Subtraction (or leading negative sign) |
| `*` | Multiplication |
| `/` | Division |
| `%` | Modulo (remainder) |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last character (`DEL`) |
| `Escape` | Clear current calculation (`AC`) |

---

## Supported Operations

### Keypad Layout

```text
AC    %     ÷     ×
7     8     9     -
4     5     6     +
1     2     3     =
0     00    .     DEL
```

### Operations Reference

| Button | Operation | Example | Result |
| --- | --- | --- | --- |
| `+` | Addition | `10 + 20` | `30` |
| `-` | Subtraction / Negative Sign | `50 - 15` / `-5 + 3` | `35` / `-2` |
| `×` | Multiplication | `12 × 5` | `60` |
| `÷` | Division | `100 ÷ 4` | `25` |
| `%` | Modulo (Remainder) | `10 % 3` | `1` |
| `.` | Decimal Input | `2.5 + 3.5` | `6` |
| `00` | Double Zero | `1` + `00` | `100` |
| `AC` | All Clear | Clears display and state | `""` |
| `DEL` | Delete Last Character | `150` → `DEL` | `15` |
| `=` | Evaluate Expression | `2 + 3 × 4` | `14` |

*(Parentheses are not part of the current keypad or parser.)*

---

## Calculation History

- **Automatic Recording**: Every valid calculation containing an operator is added to the top of the **History** list once evaluated.
- **Error Exclusion**: Failed expressions (such as division by zero or incomplete inputs) and empty submissions are never added to history.
- **Result Reuse**: Clicking any saved entry loads its numeric result into the calculator.
- **Persistent Storage**: History is stored in browser `localStorage` (`calcora_history_v1`, up to 50 recent entries) and restored automatically when you reopen or refresh the page.
- **Empty State & Reset**: When no entries exist, an empty-state guide is shown and the **Clear** button is disabled.

---

## Theme Customization

- **Dark Theme (Default)**: Deep navy workspace (`#0b121c`–`#1d3147`) paired with `#131e2c` panels, high-contrast `#ebf1f5` display, and color-coded action buttons.
- **Light Theme**: Crisp light slate workspace (`#e9eff6`–`#d3dfec`) paired with `#ffffff` panels and tuned contrast across numbers, operators, and history items.
- **Persistence**: The selected theme is saved in `localStorage` (`calcora_theme_v1`) and restored automatically on reload.

---

## Screenshots

### Desktop View — Dark Theme & History Panel
![CALCORA Desktop Dark Theme and History View](screenshots/desktop-dark.png)

### Desktop View — Light Theme & History Panel
![CALCORA Desktop Light Theme View](screenshots/desktop-light.png)

### Mobile View — Responsive Calculator & Stacked History
![CALCORA Mobile View](screenshots/mobile-view.png)

---

## Browser Compatibility

Built with standard web platform APIs (CSS Grid, CSS Custom Properties, Flexbox, ES6+ JavaScript, and `localStorage`) and compatible with modern versions of:
- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Apple Safari

*(Verified in headless Google Chrome across desktop and mobile viewports from `320px` to `1440px`.)*

---

## Future Improvements

- Add parentheses `(` `)` support for grouped sub-expressions.
- Add keyboard shortcuts or button to copy the current result to the clipboard.
- Add scientific operations (square root, exponentiation, trigonometric functions).
- Add individual history item deletion in addition to clearing all history.
