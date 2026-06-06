import { Alert, Box, Button, Card, TextField, Typography } from "@mui/material";
import React from "react";
import { getBarbers } from "../api/barbers.api";
import { useQuery } from "@tanstack/react-query";
import type { Barber } from "../types/types";
import { useNavigate } from "react-router-dom";

const Barbers = () => {
  const {
    data: barbers = [],
    isLoading,
    error,
  } = useQuery<Barber[]>({
    queryKey: ["barbers"],
    queryFn: getBarbers,
  });
  const [searchValue, setSearchValue] = React.useState("");
  const barberFullName = (barber) =>
    `${barber.user.firstName} ${barber.user.lastName}`.toLowerCase();
  const filteredBarbers = barbers.filter((barber) =>
    barberFullName(barber).includes(searchValue.toLowerCase())
  );
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", p: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700 }}>
          Nos Barbiers
        </Typography>
        <Typography variant="body1" sx={{ color: "#9ca3af", mt: 1 }}>
          Choisissez votre barbier préféré et réservez votre créneau
        </Typography>
      </Box>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Rechercher un barbier..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        sx={{
          mb: 4,
          "& .MuiOutlinedInput-root": {
            color: "#fff",
            "& fieldset": { borderColor: "rgba(255,255,255,0.2)" },
            "&:hover fieldset": { borderColor: "#D4AF37" },
            "&.Mui-focused fieldset": { borderColor: "#D4AF37" },
          },
          "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.5)" },
        }}
      />

      {/* Loading */}
      {isLoading && (
        <Typography sx={{ color: "#9ca3af", textAlign: "center", mt: 10 }}>
          Chargement...
        </Typography>
      )}

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Erreur lors du chargement des barbiers
        </Alert>
      )}

      {/* Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 3,
          alignItems: "stretch",
        }}
      >
        {filteredBarbers.map((barber) => (
          <Card
            key={barber.id}
            sx={{
              background: "rgba(255,255,255,0.05)",
              border: "0.5px solid rgba(255,255,255,0.1)",
              borderRadius: 3,
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              height: "100%",
              gap: 2,
            }}
          >
            <img
              src={barber.avatarUrl}
              alt={barber.user.firstName}
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "#D4AF37",
              }}
            />
            <Typography
              variant="h6"
              sx={{ color: "#fff", fontWeight: 700, textAlign: "center" }}
            >
              {barber.user.firstName} {barber.user.lastName}
            </Typography>
            <Box
              sx={{
                background: "rgba(212,175,55,0.15)",
                px: 2,
                py: 0.5,
                borderRadius: 99,
              }}
            >
              <Typography variant="caption" sx={{ color: "#D4AF37" }}>
                Barbier
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ color: "#9ca3af", textAlign: "center" }}
            >
              {barber.bio}
            </Typography>
            <Button
              fullWidth
              variant="outlined"
              sx={{
                borderColor: "#D4AF37",
                color: "#D4AF37",
                borderRadius: 2,
                mt: 1,
                "&:hover": {
                  background: "rgba(212,175,55,0.1)",
                  borderColor: "#D4AF37",
                },
              }}
              onClick={() => navigate(`/barbers/${barber.id}`)}
            >
              Voir le profil
            </Button>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Barbers;
