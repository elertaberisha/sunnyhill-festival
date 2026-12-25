import { MAIN_SITE } from "../config";
import { Box, Container, Typography, Breadcrumbs, Link } from "@mui/material";

// Props: crumb (breadcrumb label), title, highlight (yellow word), lead (intro text)
export default function PageHero({ crumb, title, highlight, lead }) {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        py: { xs: 6, md: 10 },
        borderBottom: 1,
        borderColor: "divider",
        isolation: "isolate",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background: "url(./banner-crowd.jpg) center 35% / cover no-repeat",
          filter: "grayscale(1)",
          opacity: 0.3
        },
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background: "linear-gradient(180deg, transparent 30%, #1c1c1e)"
        }
      }}
    >
      <Container maxWidth="lg">
        <Breadcrumbs separator={<Box component="span" sx={{ color: "secondary.main" }}>/</Box>} sx={{ mb: 2, fontFamily: '"Space Mono", monospace', fontSize: "0.82rem", textTransform: "uppercase" }}>
          <Link href={MAIN_SITE + "index.html"} color="primary">
            Home
          </Link>
          <Typography component="span" aria-current="page" sx={{ font: "inherit", color: "text.secondary" }}>
            {crumb}
          </Typography>
        </Breadcrumbs>
        <Typography variant="h1" sx={{ mb: 2 }}>
          {title}{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            {highlight}
          </Box>
        </Typography>
        <Typography sx={{ maxWidth: "58ch", fontSize: "1.2rem" }}>{lead}</Typography>
      </Container>
    </Box>
  );
}
