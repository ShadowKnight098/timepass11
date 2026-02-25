import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Palette } from "@mui/icons-material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#000", // your custom color
    },
    secondary: {
      main: "#FF6B6B",
    },
  },
});
createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
  <App />
  </ThemeProvider>
)
