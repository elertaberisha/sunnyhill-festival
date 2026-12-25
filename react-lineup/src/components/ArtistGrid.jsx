import { Grid, Paper, Typography } from "@mui/material";
import ArtistCard from "./ArtistCard";

// Props: artists (filtered list), days, favorites (ids), onToggleFavorite(id)
export default function ArtistGrid({ artists, days, favorites, onToggleFavorite }) {
  if (artists.length === 0) {
    return (
      <Paper variant="outlined" sx={{ py: 8, textAlign: "center", borderStyle: "dashed" }}>
        <Typography variant="caption" color="text.secondary">
          No artists match these filters. Try something else.
        </Typography>
      </Paper>
    );
  }

  return (
    <Grid container spacing={3} component="ul" sx={{ listStyle: "none", p: 0 }}>
      {artists.map((artist, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={artist.id} component="li">
          <ArtistCard
            artist={artist}
            day={days.find((d) => d.id === artist.day)}
            isFavorite={favorites.includes(artist.id)}
            onToggleFavorite={onToggleFavorite}
            index={index}
          />
        </Grid>
      ))}
    </Grid>
  );
}
