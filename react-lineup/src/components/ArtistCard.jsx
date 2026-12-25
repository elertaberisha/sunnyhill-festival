import { Card, CardMedia, Box, Chip, IconButton, Typography, Tooltip } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { keyframes } from "@emotion/react";

const fadeUp = keyframes`from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; }`;

// Props: artist (object), day (object), isFavorite (boolean), onToggleFavorite(id), index (for the animation delay)
export default function ArtistCard({ artist, day, isFavorite, onToggleFavorite, index }) {
  const label = isFavorite ? `Remove ${artist.name} from favourites` : `Add ${artist.name} to favourites`;

  return (
    <Card
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        aspectRatio: "4 / 5",
        pt: 8,
        animation: `${fadeUp} 0.55s ${index * 50}ms both`,
        "&:hover img": { transform: "scale(1.07)" },
        "&:hover h2, &:focus-within h2": { color: "primary.main" },
        // On touch screens, keep the bio visible without tapping the favourite button.
        "@media (min-width: 900px) and (hover: hover) and (pointer: fine)": {
          "&:not(:hover):not(:focus-within) .bio": { maxHeight: 0, opacity: 0, mt: 0 }
        }
      }}
    >
      <CardMedia
        component="img"
        image={`./artists/${artist.slug}.jpg`}
        alt={`Halftone poster artwork for ${artist.name}`}
        loading="lazy"
        sx={{ position: "absolute", inset: 0, height: "100%", objectFit: "cover", transition: "transform 0.7s" }}
      />
      <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 20%, rgba(22,22,23,0.65) 58%, rgba(22,22,23,0.95))" }} />
      <Box sx={{ position: "relative", p: { xs: 2, lg: 2.5 } }}>
        <Typography variant="h3" component="h2" sx={{ mb: 1, fontSize: "clamp(1.85rem, 3vw, 2.3rem)", transition: "color 0.3s" }}>
          {artist.name}
        </Typography>
        <Typography variant="caption" component="p">
          {artist.stage} · {day.label} · {artist.time}
        </Typography>
        <Typography className="bio" variant="body2" sx={{ maxHeight: "8em", mt: 1, overflow: "hidden", transition: "all 0.4s" }}>
          {artist.bio} ({artist.country})
        </Typography>
      </Box>

      <Chip label={artist.genre} size="small" sx={{ position: "absolute", top: 14, left: 14, bgcolor: "#161617", fontFamily: '"Space Mono", monospace', fontWeight: 700, textTransform: "uppercase", fontSize: "0.7rem", borderRadius: 1 }} />

      <Tooltip title={label}>
        <IconButton
          aria-label={label}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(artist.id)}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            p: 1.25,
            borderRadius: 1.5,
            bgcolor: isFavorite ? "secondary.main" : "#161617",
            "&:hover": { bgcolor: isFavorite ? "secondary.dark" : "#323235" }
          }}
        >
          {isFavorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </Tooltip>
    </Card>
  );
}
