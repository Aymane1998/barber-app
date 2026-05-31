import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  TextField,
  Button,
  Box,
  Typography,
  Container,
  Paper,
  Alert,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff, ContentCut } from "@mui/icons-material";
import { login } from "../api/auth.api";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await login(form);
      localStorage.setItem("token", response.token);
      navigate("/dashboard");
    } catch {
      setError("Email ou mot de passe incorrect.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {/* Logo */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <ContentCut sx={{ fontSize: 48, color: "#D4AF37", mb: 1 }} />
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: "#fff",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              BarberShop
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.5)", mt: 0.5 }}
            >
              Connectez-vous à votre espace
            </Typography>
          </Box>

          {/* Error */}
          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* Fields */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                  "&:hover fieldset": { borderColor: "#D4AF37" },
                  "&.Mui-focused fieldset": { borderColor: "#D4AF37" },
                },
                "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.5)" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#D4AF37" },
              }}
            />

            <TextField
              fullWidth
              label="Mot de passe"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      sx={{ color: "rgba(255,255,255,0.5)" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
                  "&:hover fieldset": { borderColor: "#D4AF37" },
                  "&.Mui-focused fieldset": { borderColor: "#D4AF37" },
                },
                "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.5)" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#D4AF37" },
              }}
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleLogin}
              disabled={loading}
              sx={{
                mt: 1,
                py: 1.5,
                borderRadius: 2,
                background: "linear-gradient(135deg, #D4AF37, #F5D061)",
                color: "#0f0f0f",
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: 1,
                textTransform: "uppercase",
                "&:hover": {
                  background: "linear-gradient(135deg, #F5D061, #D4AF37)",
                },
                "&:disabled": { opacity: 0.6 },
              }}
            >
              {loading ? "Connexion..." : "Se connecter"}
            </Button>
          </Box>

          {/* Register link */}
          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "rgba(255,255,255,0.5)" }}
          >
            Pas encore de compte ?{" "}
            <Link
              to="/register"
              style={{
                color: "#D4AF37",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              S'inscrire
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
