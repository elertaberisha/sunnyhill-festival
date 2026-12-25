import { createTheme } from "@mui/material/styles";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

// Same palette as the main site: grey base, yellow + pink accents, electric blue as the third colour
const display = '"Archivo Variable", "Arial Narrow", Arial, sans-serif';
const mono = '"Space Mono", "Courier New", monospace';

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#ffc21a", contrastText: "#161617" },
    secondary: { main: "#ff2e88", contrastText: "#f5f5f5" },
    info: { main: "#1a2cff" },
    background: { default: "#1c1c1e", paper: "#262628" },
    text: { primary: "#f5f5f5", secondary: "#a6a6ad" },
    divider: "#323235"
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: display,
    h1: { fontFamily: display, fontWeight: 800, fontStretch: "78%", textTransform: "uppercase", lineHeight: 0.95, fontSize: "clamp(3.2rem, 9vw, 7rem)" },
    h2: { fontFamily: display, fontWeight: 800, fontStretch: "78%", textTransform: "uppercase", lineHeight: 0.95 },
    h3: { fontFamily: display, fontWeight: 800, fontStretch: "78%", textTransform: "uppercase", lineHeight: 0.92, fontSize: "2.3rem" },
    overline: { fontFamily: mono, fontWeight: 700, letterSpacing: "0.08em", lineHeight: 1.6 },
    caption: { fontFamily: mono, textTransform: "uppercase", letterSpacing: "0.04em" },
    button: { fontFamily: mono, fontWeight: 700, letterSpacing: "0.03em" }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        // Keep keyboard targets below the sticky header and announcement.
        html: { scrollPaddingTop: "10rem" },
        "a:focus-visible, button:focus-visible, .MuiButtonBase-root.Mui-focusVisible": {
          outline: "3px solid #ffc21a",
          outlineOffset: "2px"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important"
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: { minHeight: 48, paddingInline: 24 },
        containedPrimary: { "&:hover": { backgroundColor: "#ff2e88", color: "#f5f5f5" } }
      }
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          fontFamily: mono,
          color: "#f5f5f5",
          borderColor: "#3c3c40",
          "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: "#ffc21a", color: "#161617", fontWeight: 700 }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: 50,
          backgroundColor: theme.palette.background.default,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#3c3c40" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: theme.palette.text.secondary },
          "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(255, 194, 26, 0.22)" },
          "&.Mui-focused .MuiSelect-icon": { color: theme.palette.primary.main }
        })
      }
    },
    MuiSelect: {
      defaultProps: { IconComponent: KeyboardArrowDownIcon },
      styleOverrides: {
        icon: ({ theme }) => ({ right: 12, color: theme.palette.text.secondary }),
        select: { "&.MuiOutlinedInput-input": { paddingRight: 40 } }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          minHeight: 44,
          "&.Mui-selected": { color: theme.palette.primary.main }
        })
      }
    },
    MuiInputLabel: { styleOverrides: { root: { fontFamily: mono, textTransform: "uppercase", fontSize: "0.8rem" } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } }
  }
});

export default theme;
