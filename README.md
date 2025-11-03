# APP.STORE Frontend

A modern single-page React application that showcases a curated catalog of apps built by the APPS.STORE team. Visitors can discover trending products, search across the full library, deep-dive into individual app analytics, and manage a personal list of installed titles.

## Links
 - [Live Preview](https://app-store-101.web.app/)
 - [Github Repo](https://github.com/abubakar-arman/B12A08-apps-store)

## APP.STORE Landing Page

![APP.STORE landing page](src/ui/Home.png)

## Features
- Fast client-side routing powered by React Router 7 with data loaders and lazy-loaded routes.
- Home landing page with hero messaging, product stats, and a trending apps grid.
- Searchable "All Apps" catalog with debounce-style UX and skeleton/loading feedback.
- Detailed app view that surfaces ratings, download metrics, description copy, and a Recharts-powered ratings breakdown.
- Local storage backed "Installed Apps" area with sorting controls and toast confirmations for installs/uninstalls.
- Responsive layout styled with Tailwind CSS 4 and DaisyUI, plus iconography via React Icons.

## Tech Stack
- React 19 + Vite 7
- React Router 7
- Tailwind CSS 4 & DaisyUI 5
- React Toastify 11
- Recharts 3
- ESLint (flat config) with React Hooks & Refresh plugins

## Getting Started
### Prerequisites
- Node.js `>= 18`
- npm (comes bundled with Node)

### Installation
```bash
npm install
```

### Local Development
```bash
npm run dev
```

Vite will print a local development URL (defaults to `http://localhost:5173`). The app consumes static JSON from `public/data.json`, so no additional backend or environment variables are required.

### Additional Scripts
| Script | Description |
| --- | --- |
| `npm run build` | Produces an optimized production build in `dist/`. |
| `npm run preview` | Serves the production build locally for smoke testing. |
| `npm run lint` | Runs ESLint across the project. |

## Project Structure
```text
public/
 ├─ data.json        # Primary app catalog consumed by React Router loaders
 └─ images/          # App artwork referenced by the catalog
src/
 ├─ assets/          # Brand assets (logos, hero imagery)
 ├─ components/      # Reusable UI blocks (Hero, Navbar, States, TopApps, etc.)
 ├─ layouts/         # Layout wrappers (Root with navbar/footer/toast container)
 ├─ pages/           # Route-level screens (Home, AllApps, AppDetail, InstalledApps)
 ├─ routes/          # Browser router configuration with loaders
 ├─ ui/              # Design references and mockups
 ├─ index.css        # Tailwind + DaisyUI entry styles
 └─ main.jsx         # React entry point bootstrapping RouterProvider
```

## Development Notes
- Route-level loaders fetch `public/data.json` so data stays in sync on navigation; Vite serves this file during development.
- App installs persist in `localStorage` under the `installedApps` key, enabling state to survive page reloads without a backend.
- Toast notifications (React Toastify) provide user feedback for install/uninstall operations; configuration lives in `layouts/Root.jsx`.
- Recharts' `BarChart` component renders rating distributions on the app detail page; adjust the data schema in `public/data.json` to experiment.



