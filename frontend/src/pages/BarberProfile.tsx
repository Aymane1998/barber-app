import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import type { Barber } from "../types/types";
import { getBarberById } from "../api/barbers.api";
import { Alert, Box, Button, Card, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const BarberProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: barber,
    isLoading,
    error,
  } = useQuery<Barber>({
    queryKey: ["barber", id],
    queryFn: () => getBarberById(Number(id)),
  });

  if (isLoading)
    return (
      <Typography sx={{ color: "#fff", textAlign: "center", mt: 10 }}>
        Chargement...
      </Typography>
    );
  if (error) return <Alert severity="error">Erreur lors du chargement</Alert>;
  if (!barber)
    return (
      <Typography sx={{ color: "#fff", textAlign: "center", mt: 10 }}>
        Barbier introuvable
      </Typography>
    );

  return (
    <Box sx={{ p: 4, maxWidth: 800, margin: "0 auto" }}>
      <Box>
        <Button
          sx={{
            py: 1.5,
            width: 100,
            background: "#F5D061",
            color: "#0f0f0f",
            mb: 5,
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 12,
          }}
          onClick={() => navigate("/barbers")}
        >
          <ArrowBackIcon sx={{ mr: 1 }} />
          Back
        </Button>
      </Box>
      {/* Header profil */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 4, mb: 4 }}>
        <img
          src={barber.avatarUrl}
          alt={barber.user.firstName}
          style={{ width: 120, height: 120, borderRadius: "50%" }}
        />
        <Box>
          <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700 }}>
            {barber.user.firstName} {barber.user.lastName}
          </Typography>
          <Typography variant="body1" sx={{ color: "#9ca3af", mt: 1 }}>
            {barber.bio}
          </Typography>
        </Box>
      </Box>

      {/* Services */}
      <Typography
        variant="h5"
        sx={{ color: "#D4AF37", fontWeight: 700, mb: 2 }}
      >
        Services
      </Typography>
      {barber.services?.length === 0 ? (
        <Typography sx={{ color: "#9ca3af" }}>
          Aucun service disponible
        </Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 2,
          }}
        >
          {barber.services?.map((service) => (
            <Card
              key={service.id}
              sx={{
                background: "rgba(255,255,255,0.05)",
                border: "0.5px solid rgba(255,255,255,0.1)",
                borderRadius: 3,
                p: 2,
              }}
            >
              <Typography variant="h6" sx={{ color: "#fff" }}>
                {service.name}
              </Typography>
              <Typography variant="body2" sx={{ color: "#9ca3af" }}>
                {service.duration} min
              </Typography>
              <Typography variant="h6" sx={{ color: "#D4AF37", mt: 1 }}>
                {service.price}€
              </Typography>
            </Card>
          ))}
        </Box>
      )}

      {/* Bouton réserver */}
      <Button
        fullWidth
        variant="contained"
        size="large"
        sx={{
          mt: 4,
          py: 1.5,
          borderRadius: 2,
          background: "linear-gradient(135deg, #D4AF37, #F5D061)",
          color: "#0f0f0f",
          fontWeight: 700,
          fontSize: 16,
        }}
        onClick={() =>
          navigate("/booking", {
            state: { barber, service: barber.services?.[0] },
          })
        }
      >
        Réserver un créneau
      </Button>
    </Box>
  );
};

export default BarberProfile;
