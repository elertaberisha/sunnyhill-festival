import { useEffect, useMemo, useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import Header from "./components/Header";
import AnnounceBar from "./components/AnnounceBar";
import PageHero from "./components/PageHero";
import FilterBar from "./components/FilterBar";
import ArtistGrid from "./components/ArtistGrid";
import Footer from "./components/Footer";
import { ARTISTS, FESTIVAL } from "./data/festival";

const STORAGE_KEY = "shf-react-favorites";

// Match the classic Lineup links, e.g. ?day=2 for Friday.
function initialFilters() {
  const requestedDay = new URLSearchParams(window.location.search).get("day");
  const day = FESTIVAL.days.some((d) => String(d.id) === requestedDay) ? requestedDay : "all";
  return { day, genre: "all", stage: "all", search: "", onlyFavs: false };
}

// Reads saved favourites; localStorage can be blocked, so it is wrapped in try/catch
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

// Removes accents so "arber" also finds "Arbër"
const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

export default function App() {
  // State: the filters and the saved favourites
  const [filters, setFilters] = useState(initialFilters);
  const [favorites, setFavorites] = useState(loadFavorites);

  // Save favourites every time they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      /* not saved, the page still works */
    }
  }, [favorites]);

  const genres = useMemo(() => [...new Set(ARTISTS.map((a) => a.genre))].sort(), []);

  // Derived data: the artists that match the filters
  const visibleArtists = useMemo(() => {
    const query = normalize(filters.search);
    return ARTISTS.filter(
      (a) =>
        (filters.day === "all" || a.day === Number(filters.day)) &&
        (filters.genre === "all" || a.genre === filters.genre) &&
        (filters.stage === "all" || a.stage === filters.stage) &&
        (query === "" || normalize(a.name).includes(query)) &&
        (!filters.onlyFavs || favorites.includes(a.id))
    ).sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));
  }, [filters, favorites]);

  const updateFilter = (name, value) => setFilters((prev) => ({ ...prev, [name]: value }));

  const toggleFavorite = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  return (
    <>
      <Box
        component="a"
        href="#main"
        sx={{
          position: "fixed", top: 12, left: 12, zIndex: "tooltip",
          bgcolor: "primary.main", color: "primary.contrastText", px: 2, py: 1,
          transform: "translateY(-200%)", "&:focus": { transform: "none" }
        }}
      >
        Skip to content
      </Box>
      <Header />
      <AnnounceBar />
      <Box component="main" id="main" tabIndex={-1}>
        <PageHero
          crumb="Lineup"
          title="Lineup"
          highlight="2027"
          lead="Filter the artists by day, genre or stage, search by name and save your favourites."
        />
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <FilterBar
            filters={filters}
            onChange={updateFilter}
            days={FESTIVAL.days}
            genres={genres}
            stages={FESTIVAL.stages}
          />
          <Typography variant="caption" component="p" color="text.secondary" sx={{ mb: 2.5 }} aria-live="polite">
            {visibleArtists.length} {visibleArtists.length === 1 ? "artist" : "artists"} · {favorites.length} saved
          </Typography>
          <ArtistGrid artists={visibleArtists} days={FESTIVAL.days} favorites={favorites} onToggleFavorite={toggleFavorite} />
        </Container>
      </Box>
      <Footer />
    </>
  );
}
