# ANSWERS.md

## 1. How to run

Open `index.html` file, right click and select open with liv server` — it opens directly in any browser. No install, no build step, nothing to set up.

**Live Demo:** https://YOUR_USERNAME.github.io/tip-calculator/

---

## 2. Stack & design choices

**Stack: Vanilla HTML, CSS, and JavaScript — split across 3 files.**

- `index.html` — structure and layout
- `style.css` — all styling
- `script.js` — all calculation and validation logic

I chose vanilla because this problem has zero state-management complexity — it's one screen, one calculation, no routing, no async. A framework would add boilerplate for no real benefit. Splitting into 3 files keeps each file focused and easy to read.

**Visual decision 1 — Each field has its own label above the input**

Instead of putting the label text inline next to the input, I placed a small uppercase label above each field. This makes the form easier to scan — you know what each field is before you start typing, and error messages have a clear place to appear below the input without pushing anything around.

**Visual decision 2 — Results shown in a separate dark box below the form**

The output section sits inside a dark rounded box at the bottom of the card. This creates a clear visual separation between "what you enter" and "what you get." The per-person amount is displayed larger and in a different color so it stands out immediately — that's the number people actually care about.

---

## 3. Responsive & accessibility

**Responsive behavior:**

On a 360px phone the container shrinks to full width, inputs stack naturally, and the preset buttons stay in a row with equal spacing. Text stays readable without zooming.

On a 1440px desktop the card stays centered with a max-width so it doesn't stretch awkwardly across the screen.

**Accessibility I handled:**

Error messages appear directly below the field they belong to, with a red background so they are easy to spot even without reading the text. The input border also turns red when invalid so there is a second visual cue. All inputs have proper `type` attributes so mobile keyboards show the right keypad (numeric keyboard for number fields).

**Accessibility I knowingly skipped:**

I did not add `aria-live` or screen reader labels. With another day I would add `aria-describedby` on each input pointing to its error message, and `aria-live="polite"` on the results box so screen readers announce updates as the user types.

---

## 4. AI usage

I used Claude (claude.ai) in the following places:

**a) Initial code structure** — I had an existing tip calculator that used a Calculate button and `window.alert` for errors. I asked Claude to help update it to calculate live and show inline errors. It gave me a version that still kept the Calculate button. I removed it completely because the assessment specifically said no Calculate button — everything should update as you type.

**b) The rounding logic** — I asked Claude to write a function that splits the total evenly across N people. It gave me a simple `Math.round(total / n * 100) / 100` per person. I changed this to a ceil-then-remainder approach: each person's share is rounded up to the nearest paisa, and the last person pays the leftover. This way the group never collectively underpays.

**c) Error message styling** — Claude gave me `display: none` toggled to `display: block` for showing errors. I changed this to a `max-height` transition approach so errors slide in smoothly instead of just popping in. This looks less jarring when errors appear and disappear while the user is typing.

---

## 5. Honest gap

The per-person line shows "last person pays Rs X" whenever the remainder is non-zero, which is almost every calculation. Most of the time the difference is just 1–2 paisa and it clutters the result. With another day I would only show that note when the difference is more than Rs 1, and I would clean up the output line so it reads more naturally.