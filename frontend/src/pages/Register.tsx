import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth.api";
import {
  Alert,
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { ContentCut, Visibility, VisibilityOff } from "@mui/icons-material";

const Register = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    setLoading(true);
    setError(null);
    try {
      await register(form);
      navigate("/login");
    } catch {
      setError("Une erreur est survenue lors de l'inscription.");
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
            <TextField
              fullWidth
              label="FirstName"
              type="text"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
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
              label="lastName"
              type="text"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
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
              onClick={handleRegister}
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
              {loading ? "Regestring" : "Register"}
            </Button>
          </Box>

          {/* lOGIN link */}
          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "rgba(255,255,255,0.5)" }}
          >
            Vous avez déjà un compte ?{" "}
            <Link
              to="/login"
              style={{
                color: "#D4AF37",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Login
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;
