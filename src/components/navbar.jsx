import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SchoolIcon from "@mui/icons-material/School";
import { Link } from "react-router-dom";
function App() {
  return (
    <Box>
      {/* NAVBAR */}
      <AppBar position="static" elevation={3}>
        <Toolbar>
          {/* Left icon */}
          <IconButton edge="start" color="inherit" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>

          {/* Logo + Title */}
          <SchoolIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Study Tracker
          </Typography>

          {/* Right side menu */}
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/tasks">
            Tasks
          </Button>

          <Button color="inherit" component={Link} to="/about">
            About
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default App;
