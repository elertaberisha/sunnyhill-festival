# Udhëzues për ekipin

Ky dokument shpjegon si ta vendosni projektin në GitHub, si ta ndani punën dhe si ta përgatitni prezantimin.

---

## 1. Ngritja e GitHub-it (5% e notës)

1. Lead-i krijon repository-n `sunny-hill-2027`.
2. Te **Settings → Collaborators** shton anëtarët e ekipit.
3. Shton mentorët me të drejta leximi (**Read**): Prof. Dhuratë Hyseni dhe Ass. Ariana Kadriu.
   > Dokumenti i kërkesave flet për "tre mentorë", por shënon vetëm dy emra. Pyeteni asistenten kush është i treti.
4. Te **Settings → Branches → Add rule** për `main`:
   - ✅ Require a pull request before merging
   - ✅ Require approvals: 1
   Kështu askush nuk mund të bëjë push direkt në `main`.
5. Te **Projects → New project → Board** krijohen kolonat **To Do → In Progress → Review → Done**.
6. Bëhen issues sipas tabelës më poshtë. Secili issue i caktohet një anëtari dhe vendoset në board.

## 2. Ndarja e punës sipas PR-ve

**MOS** e ngarkoni gjithë projektin me një commit. Profesorët e shohin historikun. Secili hap branch-in e vet dhe e dërgon kodin me PR.

| # | Branch | Kush | Çka fut në PR |
|---|---|---|---|
| 1 | `setup/structure` | Lead | `.gitignore`, `README.md`, folderat, `fonts/`, `js/vendor/`, `img/logo.svg` |
| 2 | `feature/base-styles` | Lead | `css/style.css` seksionet 1–6 dhe 13–16, `js/main.js`, `js/data.js` |
| 3 | `feature/home` | Anëtari 2 | `index.html`, `js/home.js`, imazhet e hero-s dhe lajmeve, CSS seksionet 7–8 |
| 4 | `feature/lineup` | Anëtari 3 | `lineup.html`, `js/lineup.js`, `img/artists/`, CSS seksioni 9 |
| 5 | `feature/tickets` | Anëtari 4 | `tickets.html`, `js/tickets.js`, CSS seksionet 10–11 |
| 6 | `feature/schedule` | Anëtari 5 | `program.html`, `js/program.js` |
| 7 | `feature/info-faq` | Anëtari 5 | `info.html`, `js/info.js`, `img/festival-map.svg`, CSS seksioni 12 |
| 8 | `feature/contact` | Anëtari 2 | `contact.html`, `js/contact.js` |
| 9 | `feature/react-lineup` | Anëtari 3 | gjithë folderi `react-lineup/` |
| 10 | `docs/final` | Lead | `docs/`, plotësimi i README-së (emrat, linqet, shfletuesit) |

Për çdo PR:
```bash
git checkout main
git pull
git checkout -b feature/lineup
# shto skedarët e tu
git add web/lineup.html web/js/lineup.js web/img/artists
git commit -m "Add lineup page with filters, search and favourites"
git push -u origin feature/lineup
```
Pastaj në GitHub hapni **Compare & pull request** dhe zgjidhni Lead-in si reviewer. Lead-i e lexon, lë të paktën një koment dhe bën **Approve → Merge**. Kartela në board kalon In Progress → Review → Done.

Këshilla:
- Bëni disa commit-e të vogla, jo një të madh.
- Commit-et shkruajini në anglisht dhe në kohën e tashme: "Add…", "Fix…", "Style…".
- Lead-i duhet të lërë komente të vërteta në review, sepse kjo vlerësohet.

## 3. Publikimi (opsional, por duket mirë)

Te **Settings → Pages → Source: main / root** faqja hapet te
`https://EMRI.github.io/sunny-hill-2027/web/`.
Për React-in përdorni `cd react-lineup && npm run build`. Publikoni përmbajtjen e `dist/` në një dosje pranë `web/`. Nëse React publikohet në një adresë tjetër, vendosni adresën e plotë të faqes kryesore te `MAIN_SITE` në `src/config.js` para ndërtimit.

## 4. Si ta provoni para mbrojtjes

Nga dosja kryesore, hapni terminalin dhe ekzekutoni këto komanda. Rreshti me `npm ci` nevojitet për instalimin fillestar dhe kur ndryshon `package-lock.json`.

```bash
cd react-lineup
npm ci
npm run dev
```

Hapni në skeda të veçanta [Home](http://localhost:5173/web/), [Lineup klasik](http://localhost:5173/web/lineup.html) dhe [Lineup në React](http://localhost:5173/). Vite i shërben të dy projektet në një portë. Nëse terminali tregon një portë tjetër, zëvendësoni `5173` në të tria adresat.

Rezultatet në Safari dhe Chrome janë te [README](../README.md#testing). Për të përsëritur demonstrimin, përdorni të dhëna fiktive. Formularët funksionojnë lokalisht pa dërguar email ose përpunuar pagesa.

## 5. Kodet për testim

| Çka | Vlera |
|---|---|
| Kodet promocionale | `STUDENT10` (−10%), `EARLYBIRD` (−15%) |
| Totali | 2 × Festival Pass me Parking dhe `STUDENT10` japin 259,20 € |
| Telefoni | `--------` refuzohet. `+383 44 123 456` pranohet. |
| Mosha më 29.07.2027 | Datëlindja 29.07.2011 pranohet. 30.07.2011 refuzohet. |
| Lineup me URL | [Klasik](http://localhost:5173/web/lineup.html?day=2) dhe [React](http://localhost:5173/?day=2) tregojnë të njëjtët katër artistë të së premtes. |
| Kërkimi | Me të gjitha ditët aktive, `arber` gjen Arbër Vale. Preferencat ruhen pas rifreskimit, veçmas në secilin version. |
| Tastiera | Me Tab kalo te emri i artistit në Home për biografinë. Me Enter hap listën e asaj dite. Në Schedule ndërro ditën me shigjeta. Në ekran të ngushtë provo Escape te menyja e hapur. |

## 6. Prezantimi (15%), plan i sugjeruar për 10–12 minuta

| Pjesa | Kush | Koha | Çka tregon |
|---|---|---|---|
| 1. Qëllimi | Lead | 1 min | Pse Sunny Hill, faqet, publiku |
| 2. GitHub | Lead | 2 min | Board-i, PR-të, review-t, rregulla e `main` |
| 3. HTML & CSS | Anëtari 2 | 2 min | Tagjet semantike, Grid/Flexbox, responsive live në DevTools, animacionet |
| 4. JavaScript | Anëtari 4 | 2.5 min | Biletat: totali me `reduce`, validimi, mosha, kodi promo |
| 5. jQuery & DOM | Anëtari 5 | 1.5 min | FAQ accordion, menyja, tab-et e Schedule me tastierë |
| 6. React | Anëtari 3 | 2 min | Komponentët, props, state, MUI. Krahasimi me versionin HTML |
| 7. Vështirësitë | Të gjithë | 1 min | Shih listën poshtë |

Shembuj nga kodi për diskutim gjatë prezantimit

- Telefoni duhet të ketë 8–16 shifra. Shenja `+`, hapësirat dhe vizat nuk numërohen si shifra.
- Emri i artistit në Home është lidhje që mund të marrë fokus. CSS shfaq biografinë me `:focus-within`, si dhe në ekranet me prekje.
- Kërkimi i "Arbër" me "arber": u zgjidh me `normalize("NFD")`.
- Elementet me `hidden` dukeshin, sepse CSS `display:flex` e mbishkruante: u zgjidh me `[hidden]{display:none !important}`.
- Menyja në mobile duhej të mbyllej me Escape dhe fokusi të kthehej te butoni.
- `localStorage` mund të jetë i bllokuar: u mbështoll me `try/catch`.
- Në React: gjendja e filtrave duhej të jetë në `App` dhe të kalojë me props te `FilterBar`, që lista dhe filtrat të mbeten të sinkronizuara.

Pyetje që mund t'ju bëjnë, dhe përgjigjet:
- *Pse `let` dhe jo `var`?* Sepse ka scope blloku dhe shmang gabimet.
- *Çka është event delegation?* Një listener te prindi (`#artist-grid`) kap klikimet e të gjitha zemrave, edhe të atyre që krijohen më vonë.
- *Dallimi mes React-it dhe versionit klasik?* Në React, `FilterBar` thërret `onChange`, `App` ndryshon gjendjen dhe `ArtistGrid` merr listën e filtruar si `props`. Në versionin klasik, `render()` e zbraz listën dhe shton kartelat në DOM me `appendChild`.
- *Pse `useMemo`?* Që lista e filtruar të rillogaritet vetëm kur ndryshojnë filtrat ose të preferuarit.
