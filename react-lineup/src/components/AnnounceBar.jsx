import { MAIN_SITE } from "../config";
import { Box, Link } from "@mui/material";
import { keyframes } from "@emotion/react";

const spin = keyframes`to { transform: rotate(360deg); }`;

export default function AnnounceBar() {
  return (
    <Box
      component="aside"
      aria-label="Announcement"
      sx={{
        position: "sticky",
        top: 72,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: { xs: 1, sm: 2 },
        minHeight: 52,
        px: { xs: 1.5, sm: 2 },
        py: 0.5,
        bgcolor: "info.main",
        fontFamily: '"Space Mono", monospace',
        fontWeight: 700,
        fontSize: { xs: "0.72rem", sm: "0.88rem" },
        textTransform: "uppercase",
        textAlign: "center"
      }}
    >
      <span>
        Early Bird tickets are live — save 15% with code <strong>EARLYBIRD</strong>
      </span>
      <Box
        component="img"
        src="./sun-sticker.svg"
        alt=""
        sx={{ width: { xs: 38, sm: 64 }, height: "auto", flexShrink: 0, my: -2, animation: `${spin} 18s linear infinite`, "@media (prefers-reduced-motion: reduce)": { animation: "none" } }}
      />
      <Link href={MAIN_SITE + "tickets.html"} color="primary" sx={{ whiteSpace: "nowrap", py: 1 }}>
        Buy now
      </Link>
    </Box>
  );
}
