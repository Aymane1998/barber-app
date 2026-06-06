import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Button,
  Box,
} from "@mui/material";
import { ContentCut, Logout } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = token
    ? jwtDecode<{ email: string; firstName: string; role: string }>(token)
    : null;
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <ContentCut sx={{ color: "#D4AF37" }} />
          <Typography
            variant="h6"
            sx={{ color: "#fff", fontWeight: 700, letterSpacing: 2 }}
          >
            BARBERSHOP
          </Typography>
        </Box>
        <Link to="/barbers" style={{ textDecoration: "none" }}>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.7)",
              "&:hover": { color: "#D4AF37" },
            }}
          >
            Barbiers
          </Typography>
        </Link>

        {/* Avatar + Logout */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar
            sx={{ bgcolor: "#D4AF37", color: "#0f0f0f", fontWeight: 700 }}
          >
            {user?.firstName?.[0].toUpperCase() ?? "U"}
          </Avatar>
          <Typography sx={{ color: "#fff", fontSize: 14 }}>
            {user?.firstName}
          </Typography>
          <Button
            onClick={handleLogout}
            startIcon={<Logout />}
            sx={{
              color: "rgba(255,255,255,0.7)",
              "&:hover": { color: "#D4AF37" },
            }}
          >
            Déconnexion
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
