# Country Explorer

A simple two-page web application that displays country data sourced from a local JavaScript file. Users can filter countries by name, region, and population, and click any card to view detailed information about that country.

---

## Pages

### Main Page (`index.html`)

- Displays 12 country cards on initial load
- **Show More** button appends 10 more cards at a time
- Three live filter fields: Country Name, Region, and Population
- Clicking a card navigates to the Details page

### Details Page (`detail.html`)

- Shows full details for the selected country: flag, population, region, sub-region, capital, currencies, and languages
- **Back** button returns to the Main page

---

## Features

- **Live filtering** — cards update as the user types or changes a filter
- **Input validation** — country name only allows letters, spaces, and hyphens; population must not exceed 1.5 billion
- **Show More / Hide** — button is automatically hidden when all matching cards are displayed
- **URL query string** — country data is passed to the Details page via encoded query parameters and decoded on arrival

---

## Getting Started

No build tools or dependencies required. Serve the project from any static file server, for example:

```bash
npx serve .
```

Then open `http://localhost:3000` in your browser.

> **Note:** The project uses ES modules (`import`/`export`), so opening `index.html` directly via `file://` will not work — a local server is required.# 🌐 Country Explorer
