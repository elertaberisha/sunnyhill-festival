import { Paper, Stack, ToggleButton, ToggleButtonGroup, TextField, MenuItem, FormControlLabel, Switch, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

// Props: filters (state object), onChange(name, value), days, genres, stages
export default function FilterBar({ filters, onChange, days, genres, stages }) {
  return (
    <Paper component="form" role="search" aria-label="Filter artists" variant="outlined" onSubmit={(e) => e.preventDefault()} sx={{ p: { xs: 1.5, sm: 2.5 }, mb: 3 }}>
      <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }}>
        <ToggleButtonGroup
          value={filters.day}
          exclusive
          size="small"
          aria-label="Day"
          onChange={(_, value) => value !== null && onChange("day", value)}
          sx={{
            flexWrap: "wrap",
            "& .MuiToggleButton-root": {
              flex: { xs: 1, lg: "none" },
              minHeight: 44,
              fontSize: { xs: "0.75rem", sm: "0.8125rem" },
              px: { xs: 0.25, sm: 1 }
            }
          }}
        >
          <ToggleButton value="all">All</ToggleButton>
          {days.map((d) => (
            <ToggleButton key={d.id} value={String(d.id)}>
              {d.short} {d.date.slice(-2)}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <TextField
          label="Search artist"
          size="small"
          value={filters.search}
          onChange={(e) => onChange("search", e.target.value)}
          sx={{ flex: 1, minWidth: 180 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            )
          }}
        />

        <TextField select id="filter-genre" label="Genre" size="small" value={filters.genre} onChange={(e) => onChange("genre", e.target.value)} sx={{ minWidth: 160 }}>
          <MenuItem value="all">All genres</MenuItem>
          {genres.map((g) => (
            <MenuItem key={g} value={g}>
              {g}
            </MenuItem>
          ))}
        </TextField>

        <TextField select id="filter-stage" label="Stage" size="small" value={filters.stage} onChange={(e) => onChange("stage", e.target.value)} sx={{ minWidth: 160 }}>
          <MenuItem value="all">All stages</MenuItem>
          {stages.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>

        <FormControlLabel
          control={<Switch color="secondary" checked={filters.onlyFavs} onChange={(e) => onChange("onlyFavs", e.target.checked)} />}
          label="Favourites only"
          sx={{ whiteSpace: "nowrap" }}
        />
      </Stack>
    </Paper>
  );
}
