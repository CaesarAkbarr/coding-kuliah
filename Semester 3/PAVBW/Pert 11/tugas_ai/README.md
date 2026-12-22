# PAVBW — Pertemuan 11: BMI Calculator

Interactive Body Mass Index (BMI) calculator built with vanilla HTML, CSS, and JavaScript. Users fill in a short personal form, the input is validated, and the page shows an alert plus a visual result panel with BMI category, healthy weight range, and a short tip.

## Files

- `index.html` — Page structure: header, hero, BMI input form, result panel, and BMI reference cards.
- `style.css` — Modern health-dashboard theme with a responsive two-column layout, custom form controls, gauge, and animations.
- `script.js` — Input validation, BMI calculation, category mapping, result rendering, alert handling, and reset logic.

## Features

- Required inputs: full name, gender, age, weight (kg), and height (cm).
- Range validation for every numeric field.
- Native `alert()` warning that lists all invalid fields at once, paired with inline error messages.
- Native `alert()` confirmation when the BMI calculation succeeds.
- BMI result with one-decimal formatting, category badge, proportional gauge marker, ideal weight range, and category-specific tip.
- Reset button that clears the form and restores the initial result placeholder.
- Responsive layout and reduced-motion support.

## BMI Formula and Categories

```text
BMI = weight (kg) / height (m)²
```

| Category | BMI range |
| :--- | :--- |
| Berat Badan Kurang | `< 18.5` |
| Berat Badan Normal | `18.5 – 24.9` |
| Berat Badan Berlebih | `25.0 – 29.9` |
| Obesitas | `≥ 30.0` |

Ideal weight range is calculated from a BMI of `18.5 – 24.9` at the user's height.

## Validation Rules

| Field | Rule |
| :--- | :--- |
| Nama lengkap | Required, 2–50 characters, letters and common name punctuation only |
| Jenis kelamin | One option must be selected |
| Usia | Integer from 10 to 120 |
| Berat badan | Number from 20 to 300 kg |
| Tinggi badan | Number from 100 to 250 cm |

## Build Steps

1. **Structure (`index.html`)** — Create the semantic page layout, link `style.css` in the head, and load `script.js` before the closing body tag. Add labels, units, error-message placeholders, and accessible attributes for every input.
2. **Styling (`style.css`)** — Define color and font variables, build the hero and two-column calculator grid, style form states (focus, checked, error), and design the dark result card with placeholder and result views.
3. **Validation (`script.js`)** — Read each field, check required values and allowed ranges, display inline errors, and show a single `alert()` summary for invalid submissions.
4. **Calculation and output (`script.js`)** — Compute BMI from weight and height, round to one decimal, map it to a category, fill the result panel, move the gauge marker, and show the success `alert()`.
5. **Reset and UX (`script.js`)** — Clear errors while typing, handle the reset button, and scroll the result panel into view after a successful calculation.
6. **Testing** — Try empty fields, out-of-range numbers, boundary values (`18.5`, `25`, `30`), valid data for each category, and the reset button.

## How to Run

Open `index.html` directly in a web browser, or run a local static server from this folder (for example, the VS Code Live Server extension or `python -m http.server`).
