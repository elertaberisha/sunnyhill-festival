/* =========================================================
   lineup.js – artist filters (map, filter, reduce, sort),
   search with string handling and favourites (localStorage)
   ========================================================= */

// Current filter state (object)
const filters = {
  day: "all",
  genre: "all",
  stage: "all",
  search: "",
  onlyFavs: false
};

let favorites = storage.get("shf-favorites", []);

const grid = document.getElementById("artist-grid");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");

const HEART_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';

// Fills a <select> with values
function fillSelect(selectId, values) {
  const select = document.getElementById(selectId);
  values.forEach(function (value) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

// Unique values of one property, sorted (map + filter + sort)
function uniqueValues(key) {
  return ARTISTS.map(function (a) {
    return a[key];
  })
    .filter(function (value, index, arr) {
      return arr.indexOf(value) === index;
    })
    .sort();
}

// Artists that match all filters
function getFilteredArtists() {
  const query = normalizeText(filters.search);

  return ARTISTS.filter(function (artist) {
    const matchDay = filters.day === "all" || artist.day === Number(filters.day);
    const matchGenre = filters.genre === "all" || artist.genre === filters.genre;
    const matchStage = filters.stage === "all" || artist.stage === filters.stage;
    const matchSearch = query === "" || normalizeText(artist.name).includes(query);
    const matchFav = !filters.onlyFavs || favorites.includes(artist.id);
    return matchDay && matchGenre && matchStage && matchSearch && matchFav;
  }).sort(function (a, b) {
    return a.day - b.day || a.time.localeCompare(b.time);
  });
}

// Builds one artist card with the DOM
function buildCard(artist, index) {
  const isFav = favorites.includes(artist.id);
  const day = getDay(artist.day);
  const li = document.createElement("li");
  li.className = "artist-card";
  li.style.animationDelay = index * 50 + "ms";
  li.innerHTML =
    '<img src="img/artists/' + artist.slug + '.jpg" alt="Halftone poster artwork for ' + artist.name + '" loading="lazy" width="640" height="800">' +
    '<span class="tag">' + artist.genre + "</span>" +
    '<button class="fav-btn" type="button" data-id="' + artist.id + '" aria-pressed="' + isFav + '" aria-label="' +
    (isFav ? "Remove " + artist.name + " from favourites" : "Add " + artist.name + " to favourites") + '">' + HEART_SVG + "</button>" +
    '<div class="info">' +
    "<h3>" + artist.name + "</h3>" +
    '<p class="meta">' + artist.stage + " · " + day.label + " · " + artist.time + "</p>" +
    '<p class="bio">' + artist.bio + " (" + artist.country + ")</p>" +
    "</div>";
  return li;
}

function render() {
  const list = getFilteredArtists();
  grid.innerHTML = "";

  list.forEach(function (artist, index) {
    grid.appendChild(buildCard(artist, index));
  });

  // Count the different genres in the result (reduce)
  const genres = list.reduce(function (acc, a) {
    acc[a.genre] = (acc[a.genre] || 0) + 1;
    return acc;
  }, {});
  const genreCount = Object.keys(genres).length;

  resultCount.textContent =
    list.length === 0
      ? ""
      : list.length + (list.length === 1 ? " artist" : " artists") + " · " +
        genreCount + (genreCount === 1 ? " genre" : " genres") + " · " +
        favorites.length + " saved";
  emptyState.hidden = list.length !== 0;
}

/* ---------- Events ---------- */
fillSelect("genre", uniqueValues("genre"));
fillSelect("stage", FESTIVAL.stages);

document.getElementById("day-chips").addEventListener("click", function (event) {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  this.querySelectorAll(".chip").forEach(function (c) {
    c.setAttribute("aria-pressed", String(c === chip));
  });
  filters.day = chip.dataset.day;
  render();
});

document.getElementById("genre").addEventListener("change", function () {
  filters.genre = this.value;
  render();
});

document.getElementById("stage").addEventListener("change", function () {
  filters.stage = this.value;
  render();
});

const favouritesFilter = document.getElementById("only-favs");
favouritesFilter.insertAdjacentHTML("afterbegin", HEART_SVG);
favouritesFilter.addEventListener("click", function () {
  filters.onlyFavs = !filters.onlyFavs;
  this.setAttribute("aria-pressed", String(filters.onlyFavs));
  render();
});

// Search waits 250 ms after typing stops (debounce with setTimeout)
let searchTimer;
document.getElementById("search").addEventListener("input", function () {
  const value = this.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(function () {
    filters.search = value;
    render();
  }, 250);
});

document.getElementById("filter-form").addEventListener("submit", function (event) {
  event.preventDefault();
});

// Event delegation for the heart buttons
grid.addEventListener("click", function (event) {
  const btn = event.target.closest(".fav-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(function (f) {
      return f !== id;
    });
  } else {
    favorites.push(id);
  }
  storage.set("shf-favorites", favorites);
  render();

  // Keep keyboard focus on the same button after re-rendering
  const newBtn = grid.querySelector('.fav-btn[data-id="' + id + '"]');
  if (newBtn) newBtn.focus();
});

// Read the day from the URL, e.g. lineup.html?day=2
const requestedDay = new URLSearchParams(window.location.search).get("day");
const dayChip = Array.from(document.querySelectorAll("#day-chips .chip")).find(function (chip) {
  return chip.dataset.day === requestedDay;
});
if (dayChip) dayChip.click();
else render();
