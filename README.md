# Life Insurance Explained

A simple website that explains how the life insurance industry works, with a growing section on Nepal.

Plain HTML, CSS and JavaScript. No build step, no frameworks. Open any `.html` file in a browser to see it, or publish it with GitHub Pages.

## What is in it

| Page | File |
| --- | --- |
| Start here | `index.html` |
| 1. How a life insurer makes money | `how-it-works.html` |
| 2. Bonuses, and what they really pay (with a calculator) | `bonus.html` |
| 3. Matching assets to promises (ALM, with a book yield tool) | `alm.html` |
| 4. Where the money is invested | `investments.html` |
| 5. How insurers fail | `failures.html` |
| 6. Profit and valuation (with a P/B tool) | `valuation.html` |
| 7. Why the good ones win | `winners.html` |
| Nepal market today | `nepal.html` (reads `data/nepal.js`) |
| Playbook for a Nepali insurer | `playbook.html` |
| Nepal updates log | `updates.html` (reads `data/updates.js`) |
| Glossary | `glossary.html` (reads `assets/glossary.js`) |
| Sources and how to track | `sources.html` |

## How to add things

**A Nepal news item.** Open `data/updates.js`, copy one block to the top of the list, and edit the date, tag, title, text and source link. It appears on the updates page and on the home page.

**New Nepal numbers** (a new bonus declaration, quarterly results, a new rule). Open `data/nepal.js` and edit the right list: `snapshot`, `insurers`, `bonus`, `rules` or `openItems`. Change `asOf` to the new date. The Nepal page tables and charts redraw from this file.

**A glossary term.** Open `assets/glossary.js` and copy a line. To show a pop-up for it anywhere, write `<span class="g" data-g="yourkey">word</span>`.

**A new chapter.** Copy `_template.html` to a new file name, set `data-page` in its `<body>` tag, and add one line to the `CHAPTERS` list at the top of `assets/site.js`. The side menu and the previous and next links update themselves.

## Publishing with GitHub Pages

1. Settings > General > Danger Zone > Change visibility to Public (Pages on a private repository needs a paid GitHub plan).
2. Settings > Pages > Build and deployment > Source: Deploy from a branch. Branch: `main`, folder `/ (root)`. Save.
3. After a minute the site is live at `https://bisheshamatya.github.io/life-insurance-explained/`.

## Conventions

- Nepal figures in NRs. on Bikram Sambat fiscal years (FY 2082/83 = mid-July 2025 to mid-July 2026). Indian fiscal years run April to March.
- Valuations written as Mcap NRs. X Bn (NRs. Y per share).
- Every figure carries its period and a source link.
- Font: Gill Sans MT, falling back to Gill Sans, Calibri or Segoe UI.
