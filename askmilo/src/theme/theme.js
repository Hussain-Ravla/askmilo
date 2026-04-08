import { createTheme } from "@mui/material/styles";

const theme = createTheme({
 
  components: {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 10,
        height: "44px",
        textTransform: "none",
      },
    },
  },
},

  palette: {
    primary: {
      main: "#AAC528", // from Figma screenshot
    },
    background: {
      default: "#000000", // dark background visible in design
    },
    text: {
      primary: "#FFFFFF",
    },
  },

  typography: {
    fontFamily: "Inter, sans-serif", // safe default (can adjust later)
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },

  shape: {
    borderRadius: 10, // EXACT from screenshot
  },
});

export default theme;
