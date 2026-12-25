import { MAIN_SITE } from "../config";
import { useState } from "react";
import { AppBar, Toolbar, Box, Button, IconButton, Drawer, List, ListItemButton, ListItemText, Container, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

// Links point back to the main HTML/CSS/JS site
const LINKS = [
  { label: "Home", href: MAIN_SITE + "index.html" },
  { label: "Lineup", href: "#", current: true },
  { label: "Schedule", href: MAIN_SITE + "program.html" },
  { label: "Info & FAQ", href: MAIN_SITE + "info.html" },
  { label: "Contact", href: MAIN_SITE + "contact.html" }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "rgba(28,28,30,0.95)", borderBottom: 1, borderColor: "divider", backdropFilter: "blur(8px)" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 72, justifyContent: "space-between" }}>
          <Box component="a" href={MAIN_SITE + "index.html"} sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "inherit", textDecoration: "none" }}>
            <Box component="img" src="./logo.svg" alt="" width={40} height={40} />
            <Typography sx={{ fontWeight: 800, fontStretch: "80%", textTransform: "uppercase", lineHeight: 1 }}>
              Sunny Hill
              <Box component="small" sx={{ display: "block", fontSize: "0.75rem", letterSpacing: "0.18em", color: "text.secondary", fontWeight: 600 }}>
                Festival 2027
              </Box>
            </Typography>
          </Box>

          <Box
            component="nav"
            aria-label="Main navigation"
            sx={{
              display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5,
              "& .MuiButton-root": { px: { md: 1.5, lg: 3 } }
            }}
          >
            {LINKS.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                sx={{ color: link.current ? "primary.main" : "text.primary", fontWeight: 400, "&:hover": { color: "primary.main", bgcolor: "transparent" } }}
              >
                {link.label}
              </Button>
            ))}
            <Button variant="contained" href={MAIN_SITE + "tickets.html"} sx={{ ml: 1 }}>
              Tickets
            </Button>
          </Box>

          <IconButton
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls={open ? "mobile-nav" : undefined}
            onClick={() => setOpen(true)}
            sx={{ display: { md: "none" }, p: 1.25, border: 1, borderColor: "divider", borderRadius: 1.5 }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: 280, bgcolor: "background.default" } }}>
        <IconButton aria-label="Close menu" onClick={() => setOpen(false)} sx={{ alignSelf: "flex-end", m: 1, p: 1.25 }}>
          <CloseIcon />
        </IconButton>
        <List id="mobile-nav" component="nav" aria-label="Mobile navigation">
          {[...LINKS, { label: "Tickets", href: MAIN_SITE + "tickets.html" }].map((link) => (
            <ListItemButton key={link.label} component="a" href={link.href} aria-current={link.current ? "page" : undefined} onClick={() => setOpen(false)}>
              <ListItemText primary={link.label} primaryTypographyProps={{ fontFamily: '"Space Mono", monospace', textTransform: "uppercase" }} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
