# Sunny Hill Festival 2027 – Student Web Project

**Course:** Client-Side Web Programming (Programimi në Ueb nga Ana e Klientit)
**University of Prishtina – Faculty of Electrical and Computer Engineering**
**Mentors:** Prof. Ass. Dr. Dhuratë Hyseni, Ass. MSc. Ariana Kadriu

A website for the 2027 edition of Sunny Hill Festival in Prishtina. This is a student project, not the official festival website. The artists and dates are placeholders.

## Team

| Name | Role | Pages / parts |
|---|---|---|
| Elerta Berisha | Project lead | Shared header, footer, `main.js`, reviews and merges |
| Fletza Osmanaj | Developer | Home |
| Adem Shkreta | Developer | Lineup + React project |
| Elerta Berisha | Developer | Tickets |
| Elerta Berisha | Developer | Schedule, Info & FAQ, Contact |

## Links

- Repository: https://github.com/elertaberisha/sunnyhill-festival
- Live site (GitHub Pages): _add link_
- Kanban board (GitHub Projects): _add link_

## Run it

To demonstrate both versions, start Vite from the project root with Node.js and npm installed. Run `npm ci` on the first setup and whenever the lockfile changes.

```bash
cd react-lineup
npm ci
npm run dev
```

| Local page | What to show |
|---|---|
| [Main site](http://localhost:5173/web/) | All six HTML pages |
| [Original Lineup](http://localhost:5173/web/lineup.html) | JavaScript builds the artist cards and updates the DOM |
| [React Lineup](http://localhost:5173/) | React state, props and Material UI |

These links use Vite's default port. If Vite reports another port, use it for all three links. The original site stays in `web/` and the React app stays in `react-lineup/`. See the [React README](react-lineup/README.md) for build and hosting instructions.

To run the main site alone, open `web/index.html` in a browser. The site includes its fonts and jQuery locally. Orders, contact messages and newsletter signups are browser demos. They do not process payments, send emails or register subscribers.

## Project structure

```
sunny-hill-2027/
├── web/                     # Main project: HTML, CSS, JavaScript, jQuery
│   ├── index.html           # Home
│   ├── lineup.html          # Lineup (filters, search, favourites)
│   ├── program.html         # Schedule (tabs, tables, stage filter)
│   ├── tickets.html         # Tickets (order form, live total, validation)
│   ├── info.html            # Info & FAQ (map, rules, checklist, accordion)
│   ├── contact.html         # Contact (form, validation, counter)
│   ├── css/style.css
│   ├── js/                  # data.js, main.js and one file per page
│   │   └── vendor/jquery.min.js
│   ├── fonts/               # Archivo + Space Mono (OFL licence)
│   └── img/
├── react-lineup/            # Separate project: Lineup page in React + Material UI
└── docs/                    # Team guide, presentation plan, requirements checklist only for team
```

## Pages

| Page | What it does |
|---|---|
| **Home** | Live countdown to the festival, scrolling artist names, headliners filtered by day, animated statistics, news, newsletter form |
| **Lineup** | 16 artists rendered from data; filters for day, genre and stage; search that ignores accents; favourites saved in `localStorage` |
| **Schedule** | Accessible tabs (also work with the arrow keys), one table per day, filter by stage |
| **Tickets** | Ticket and extras options built from arrays, live total with `reduce`, promo codes, age check from the date of birth, full validation |
| **Info & FAQ** | Map, transport, rules, a checklist with a progress bar, FAQ accordion with jQuery |
| **Contact** | Validated form, character counter, success message with date and time |

## Requirements covered

### HTML (20%)
- Semantic tags: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `address`, `time`, `dl`
- One `h1` per page and a logical heading order
- Forms with `fieldset`/`legend`, tables with `caption`, `thead`, `tbody`, `tfoot` and `scope`, plus lists, links and images
- SEO: a unique `title` and `meta description` on every page, plus Open Graph tags, and `alt` text on every image
- Accessibility: a `label` for every field, a "Skip to content" link, visible focus styles, `aria-*` attributes, keyboard navigation (menu, tabs, accordion, Escape key)
- One home page and five functional pages (the minimum is one plus four)

### CSS (20%)
- Custom properties (variables), self-hosted fonts with `@font-face`, gradients and background images
- Box model with `margin`, `padding` and `border`
- **Flexbox** for the header, buttons and filters; **CSS Grid** for cards, forms, the footer and statistics
- Responsive layouts for desktop, tablet (≤1080px) and mobile (≤680px)
- Pseudo-classes and pseudo-elements: `:hover`, `:focus`, `:focus-visible`, `:nth-child`, `:has`, `:active`, `:disabled`, `::before`, `::after`, `::selection`, `::placeholder`
- `transition`, `transform` and 7 `@keyframes` animations (spin, slowZoom, riseIn, marquee, fadeUp, tick, pop)
- `prefers-reduced-motion` support

### JavaScript (20%)
- Form validation on three forms with feedback for invalid fields and a confirmation on success
- DOM manipulation creates cards, options and order summaries, and filters rows in the schedule tables
- Arrays, objects, functions and events: `click`, `input`, `change`, `blur`, `submit`, `keydown`, plus event delegation
- `map`, `filter`, `reduce`, `find`, `sort`, `every` and callbacks; `setTimeout` for the countdown, search debounce, simulated sending and hiding messages
- Dates: countdown, age on the festival date, date formatting, opening today's tab automatically
- Strings: capitalising names, removing accents for search, promo codes, padding, regular expressions
- **jQuery:** mobile menu, back-to-top animation, FAQ `slideToggle`, `fadeIn`/`fadeOut` messages, checklist
- User feedback: elements that show and hide, error and success messages, button loading states

### React + UI library (20%)
See [`react-lineup/README.md`](react-lineup/README.md): 8 components, props, `useState`, `useEffect`, `useMemo` and Material UI.

### Testing

The following checks were run on 24 December 2026.

| Environment | Checks and results |
|---|---|
| Chrome and Safari on macOS | Both lineups found Arbër Vale with `arber` and retained a favourite after reload. The schedule moved from Friday to Saturday with the right arrow. The ticket form reported missing details. |
| Chrome | Two festival passes with parking and `STUDENT10` produced a total of €259.20. |
| Safari after the fixes | The phone field rejected `--------` and accepted `+383 44 123 456`. The contact form showed errors, confirmed a valid demo message and reset the counter. Escape closed the mobile menu and restored focus. The React Schedule link opened the original timetable after restarting Vite. |
| Safari responsive layout | All six HTML pages and the React page fit the viewport without page-level horizontal scrolling at 320, 375, 390, 680, 768, 960, 1024, 1280 and 1440 CSS pixels. These were simulated screen widths on a Mac. Wide tables scroll inside their own containers. |
| Production build | `npm run build` completed successfully in `react-lineup/`. |

## Credits
- Fonts: [Archivo](https://fonts.google.com/specimen/Archivo) and [Space Mono](https://fonts.google.com/specimen/Space+Mono), SIL Open Font License
- [jQuery 3.7.1](https://jquery.com/), MIT License
- All images were generated for this project. No external photos are used.
