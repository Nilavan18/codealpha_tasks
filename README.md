# Calculator – Interactive Web Calculator

## Project Overview

**Calculator – Interactive Web Calculator** is a responsive, accessible web-based calculator built with vanilla HTML5, CSS3, and JavaScript. It pairs a dark navy interface and color-coded 4×5 keypad with a custom, safe arithmetic expression parser (written without `eval()` or `Function()`), input validation, error recovery, and full keyboard support.

---

## Features

- **Core Arithmetic Operations**: Supports addition (`+`), subtraction (`-`), multiplication (`*`), division (`/`), and modulo/remainder (`%`) with standard operator precedence (`*`, `/`, `%` evaluated before `+`, `-`).
- **Decimal & Double-Zero Input**: Supports floating-point calculations (`.`) and quick double-zero entry (`00`), while preventing multiple decimal points within a single number.
- **Clear & Edit Controls**: Includes **AC** (Clear All) to reset the current calculation and **DEL** (Delete Last Character) to edit the expression character by character.
- **Safe Arithmetic Expression Parser**: Uses a custom tokenizer and recursive-descent parser in `script.js` instead of `eval()` or `Function()`.
- **Input Validation & Error Handling**:
  - Catches division by zero and modulo by zero cleanly with an `Error` state instead of displaying `Infinity` or `NaN`.
  - Prevents consecutive binary operators by replacing the trailing operator with the newly selected one.
  - Rejects incomplete or malformed expressions and safely ignores empty calculations.
  - Allows starting a fresh calculation immediately after an error.
- **Full Keyboard Support**: Supports number keys, arithmetic operators, `Enter`/`=`, `Backspace`, and `Escape`, with synchronized visual button-press feedback.
- **Responsive Design**: Adapts cleanly across mobile, tablet, and desktop screen sizes using a 4-column CSS Grid layout (`minmax(0, 1fr)`) with no horizontal overflow.
- **Interactive Animations**: Subtle hover elevation, click/key-press scale transitions, and `prefers-reduced-motion` support.
- **Accessible Controls**: Built with a semantic `<main>` landmark, descriptive `aria-label` attributes, an `aria-live="polite"` display, `tabular-nums` alignment, and visible `:focus-visible` outlines.
- **Themed Visual Design**: Dark navy gradient background, dark blue calculator body, high-contrast light display, orange operator buttons, green equals button, red clear button, and purple delete button.

---

## Technologies Used

- **HTML5**: Semantic markup, ARIA attributes, and inline SVG favicon (`index.html`).
- **CSS3**: CSS Grid keypad layout, Flexbox centering, responsive media queries, transitions, and focus/motion accessibility rules (`style.css`).
- **JavaScript (ES6+)**: DOM event delegation, input state management, keyboard handling, and a custom recursive-descent arithmetic parser (`script.js`).

---

## Project Structure

```text
Calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How to Run Locally

No build tools, package managers, or external dependencies are required.

### Option 1: Open Directly in a Browser
1. Clone or download the `Calculator` folder to your computer.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari).

### Option 2: Run with a Local Development Server
If you prefer serving the files over HTTP:

**Using Python:**
```bash
cd Calculator
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

**Using VS Code Live Server:**
1. Open the `Calculator` folder in Visual Studio Code.
2. Right-click `index.html` and select **Open with Live Server**.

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
| `Enter` or `=` | Evaluate the current expression |
| `Backspace` | Delete the last character (`DEL`) |
| `Escape` | Clear the entire expression (`AC`) |

---

## Supported Operations

### Keypad Layout

```text
AC    %     /     *
7     8     9     -
4     5     6     +
1     2     3     =
0     00    .     DEL
```

### Operations Reference

| Button | Operation | Description | Example |
| --- | --- | --- | --- |
| `+` | Addition | Adds two numbers | `10 + 20` → `30` |
| `-` | Subtraction / Unary Minus | Subtracts values or starts a negative number | `50 - 15` → `35` |
| `*` | Multiplication | Multiplies two numbers (higher precedence) | `12 * 5` → `60` |
| `/` | Division | Divides numbers; triggers `Error` on `/ 0` | `100 / 4` → `25` |
| `%` | Modulo | Computes the remainder; triggers `Error` on `% 0` | `10 % 3` → `1` |
| `.` | Decimal Point | Enters fractional numbers (auto-prefixes `0.` if needed) | `2.5 + 3.5` → `6` |
| `00` | Double Zero | Appends `00` to non-zero or decimal numbers | `1` + `00` → `100` |
| `AC` | All Clear | Clears the display and resets state | — |
| `DEL` | Delete | Removes the last character (or clears `Error`) | `123` → `12` |
| `=` | Equals | Evaluates the expression and displays the result | — |

---

## Screenshots

> Add screenshots of the application here before submission.

- **Desktop View**: `[Placeholder: Add desktop screenshot here]`
- **Mobile View**: `[Placeholder: Add mobile screenshot here]`
- **Error Handling State**: `[Placeholder: Add error state screenshot here]`

---

## Future Improvements

- Add support for parentheses `(` `)` to group sub-expressions.
- Add calculation history panel to review and reuse recent expressions.
- Add scientific functions (square root, exponentiation, trigonometric operations).
- Add a toggle between dark and light UI themes.
- Add copy-to-clipboard support for the displayed result.

---

## Author

- **Name**: `[Your Name]`
- **Course / Program**: `[Your Program / Internship Track]`
- **GitHub / Portfolio**: `[Your Profile URL]`
