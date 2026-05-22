# Tip Calculator

A single-screen tip calculator and bill splitter. Built with vanilla HTML, CSS, and JavaScript — no build step, no dependencies, just open and use.

## Project Structure

```
tip-calculator/
├── index.html    # main HTML structure
├── style.css     # all styling
└── script.js     # all JavaScript logic
```

## How to run

**Option 1 — just open the file (easiest)**

Open `index.html` file, right click and select open with liv server  — it opens directly in your browser. No install needed.


**Live Demo:** https://YOUR_USERNAME.github.io/tip-calculator/

## Stack

Vanilla HTML, CSS, and JavaScript — split across 3 files, no frameworks, no build tools.

## Features

- Live calculation — updates as you type, no Calculate button
- 10% / 15% / 20% tip presets + custom % input (presets stay in sync)
- Inline validation — error messages appear near each field, no alerts
- Rounding policy: ceil per-person share to nearest paisa; last person pays the remainder
- Reset button returns app to clean state
- Responsive: works on mobile and desktop