# Country Typeahead

A small React + Vite project that lets users search countries with a typeahead input. The app supports keyboard navigation, quick filtering by common or official country names, and a simple country detail preview after selection.

## Features

- Search countries by common name or official name
- Keyboard-friendly suggestions with arrow key navigation and enter-to-select
- Empty state for unmatched searches
- Selected country summary with region and capital
- Responsive UI styled for desktop and mobile

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 4
- ESLint 9

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Project Structure

```text
.
├── public/
├── src/
│   ├── App.jsx
│   ├── countries.json
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- Country data is stored locally in `src/countries.json`.
- Production builds currently include the full country dataset, so the bundle is larger than a minimal demo app.

## Publishing To GitHub

1. Create a new repository on GitHub.
2. Add the remote:

```bash
git remote add origin <your-repo-url>
```

3. Commit and push:

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```
