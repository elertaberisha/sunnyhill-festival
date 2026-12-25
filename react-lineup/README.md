# Lineup page – React + Material UI

The Lineup page of the main site rebuilt with **React 18** and **Material UI 6** (requirement 6 of the project).

## Run both sites locally

From the project root (`sunny-hill-2027`), run the following commands.

```bash
cd react-lineup
npm ci
npm run dev
```

Compare [the React lineup](http://127.0.0.1:5173/) with [the original lineup](http://127.0.0.1:5173/web/lineup.html). The Vite server uses `sirv` to serve the original `../web/` folder at [`/web/`](http://127.0.0.1:5173/web/). This lets the React navigation open pages such as **Schedule** and **Tickets** with a single local server. The two versions store favourites separately.

## Preview the production build

Stop Vite with Ctrl+C, then run these commands from `react-lineup/`.

```bash
npm run build
npm run preview
```

Open [the preview](http://127.0.0.1:4173/). It serves the React build from `dist/` and the original pages from [`/web/`](http://127.0.0.1:4173/web/).

The build contains only the React project. For static hosting, publish the contents of `dist/` in a folder next to `web/`, or set `MAIN_SITE` in `src/config.js` to the main site's full URL ending in `/` before building.

## Structure

```
src/
├── main.jsx              # entry point: ThemeProvider + CssBaseline + fonts
├── App.jsx               # state (filters, favourites), filtering logic, layout
├── theme.js              # MUI theme: grey / yellow / pink / blue, Archivo + Space Mono
├── config.js             # MAIN_SITE: link back to the HTML/CSS/JS site
├── data/festival.js      # festival days, stages and artists
└── components/
    ├── Header.jsx        # AppBar, desktop nav, mobile Drawer (useState)
    ├── AnnounceBar.jsx   # blue announcement bar with the spinning sun
    ├── PageHero.jsx      # props: crumb, title, highlight, lead
    ├── FilterBar.jsx     # ToggleButtonGroup, TextField, Select, Switch (controlled)
    ├── ArtistGrid.jsx    # Grid of cards + empty state
    ├── ArtistCard.jsx    # Card, CardMedia, Chip, IconButton (favourite)
    └── Footer.jsx
```

## What it shows

| Concept | Where |
|---|---|
| Components | `App` and 7 components in `src/components/` |
| Props | `PageHero`, `FilterBar`, `ArtistGrid`, `ArtistCard` receive data and callbacks |
| State | `useState` for filters and favourites in `App.jsx`, menu state in `Header.jsx` |
| Side effects | `useEffect` saves favourites to `localStorage` |
| Derived data | `useMemo` + `filter` / `map` / `sort` for the visible artists |
| UI library | MUI: `AppBar`, `Drawer`, `Card`, `Grid`, `ToggleButtonGroup`, `TextField`, `Switch`, `Chip`, `Breadcrumbs`, `Tooltip`, theme |
| Accessibility | labels on every input, `aria-label` / `aria-pressed` on the favourite buttons, keyboard-usable controls |
