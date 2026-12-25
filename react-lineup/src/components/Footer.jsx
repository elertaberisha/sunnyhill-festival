import { MAIN_SITE } from "../config";
import { Box, Container, Grid, Typography, Link, Stack } from "@mui/material";

const PAGES = [
  ["Home", MAIN_SITE + "index.html"],
  ["Lineup", "#"],
  ["Schedule", MAIN_SITE + "program.html"],
  ["Info & FAQ", MAIN_SITE + "info.html"],
  ["Contact", MAIN_SITE + "contact.html"],
  ["Tickets", MAIN_SITE + "tickets.html"]
];

const heading = { fontFamily: '"Space Mono", monospace', fontWeight: 700, fontSize: "0.82rem", color: "primary.main", mb: 1.5, textTransform: "uppercase" };

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#161617", borderTop: 1, borderColor: "divider", pt: 9, pb: 4 }}>
      <Container maxWidth="lg">
        <Typography aria-hidden="true" sx={{ fontWeight: 800, fontStretch: "70%", textTransform: "uppercase", lineHeight: 0.85, fontSize: "clamp(3.5rem, 12vw, 9rem)", mb: 6 }}>
          Sunny Hill{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            2027
          </Box>
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Typography component="h2" sx={heading}>
              About
            </Typography>
            <Typography color="text.secondary">
              The Lineup page rebuilt with React and Material UI, as a separate part of the student project for “Client-Side Web Programming”.
            </Typography>
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography component="h2" sx={heading}>
              Pages
            </Typography>
            <Stack component="nav" aria-label="Footer navigation" spacing={0.8}>
              {PAGES.map(([label, href]) => (
                <Link key={label} href={href} color="text.primary" underline="hover">
                  {label}
                </Link>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={6} md={4}>
            <Typography component="h2" sx={heading}>
              Dates
            </Typography>
            <Typography>29 July – 1 August 2027</Typography>
            <Typography>Gates open at 17:00</Typography>
            <Typography>4 days · 3 stages</Typography>
          </Grid>
        </Grid>
        <Typography variant="caption" component="p" color="text.secondary" sx={{ mt: 6, pt: 2, borderTop: 1, borderColor: "divider" }}>
          © {new Date().getFullYear()} Sunny Hill Festival · Student project, not the official website
        </Typography>
      </Container>
    </Box>
  );
}
