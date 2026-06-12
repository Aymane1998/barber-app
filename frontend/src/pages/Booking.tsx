import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Button, Card, Typography, Alert } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { createBooking } from "../api/bookings.api";
import { jwtDecode } from "jwt-decode";

const Booking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { barber, service } = location.state || {};

  const [bookingDate, setBookingDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const token = localStorage.getItem("token");
  const user = token ? jwtDecode<{ id: number }>(token) : null;

  const handleBooking = async () => {
    if (!bookingDate) {
      setError("Veuillez choisir une date et une heure.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await createBooking({
        clientId: user!.id,
        barberId: barber.id,
        serviceId: service.id,
        bookingDate: new Date(bookingDate).toISOString(),
      });
      setSuccess(true);
    } catch {
      setError("Erreur lors de la réservation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 600, margin: "0 auto" }}>
      <Button
        onClick={() => navigate(-1)}
        sx={{ background: "#F5D061", color: "#0f0f0f", fontWeight: 700, mb: 4 }}
        startIcon={<ArrowBack />}
      >
        Back
      </Button>

      <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mb: 4 }}>
        Réserver un créneau
      </Typography>

      {/* Résumé */}
      <Card
        sx={{
          background: "rgba(255,255,255,0.05)",
          border: "0.5px solid rgba(255,255,255,0.1)",
          borderRadius: 3,
          p: 3,
          mb: 3,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: "#D4AF37", fontWeight: 700, mb: 2 }}
        >
          Récapitulatif
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography sx={{ color: "#fff" }}>
            <span style={{ color: "#9ca3af" }}>Barbier :</span>{" "}
            {barber?.user?.firstName} {barber?.user?.lastName}
          </Typography>
          <Typography sx={{ color: "#fff" }}>
            <span style={{ color: "#9ca3af" }}>Service :</span> {service?.name}
          </Typography>
          <Typography sx={{ color: "#fff" }}>
            <span style={{ color: "#9ca3af" }}>Durée :</span>{" "}
            {service?.duration} min
          </Typography>
          <Typography
            sx={{ color: "#D4AF37", fontWeight: 700, fontSize: 20, mt: 1 }}
          >
            {service?.price}€
          </Typography>
        </Box>
      </Card>

      {/* Date picker */}
      <Card
        sx={{
          background: "rgba(255,255,255,0.05)",
          border: "0.5px solid rgba(255,255,255,0.1)",
          borderRadius: 3,
          p: 3,
          mb: 3,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: "#D4AF37", fontWeight: 700, mb: 2 }}
        >
          Choisir une date et heure
        </Typography>
        <input
          type="datetime-local"
          value={bookingDate}
          onChange={(e) => setBookingDate(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "0.5px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.05)",
            color: "#fff",
            fontSize: "16px",
          }}
        />
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success ? (
        <Card
          sx={{
            background: "rgba(212,175,55,0.1)",
            border: "1px solid #D4AF37",
            borderRadius: 3,
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="h6" sx={{ color: "#D4AF37", fontWeight: 700 }}>
            ✅ Réservation confirmée !
          </Typography>
          <Typography sx={{ color: "#9ca3af", mt: 1 }}>
            Votre rendez-vous a été enregistré avec succès.
          </Typography>
          <Button
            sx={{ mt: 2, color: "#D4AF37", borderColor: "#D4AF37" }}
            variant="outlined"
            onClick={() => navigate("/barbers")}
          >
            Retour aux barbiers
          </Button>
        </Card>
      ) : (
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={handleBooking}
          disabled={loading}
          sx={{
            py: 1.5,
            borderRadius: 2,
            background: "linear-gradient(135deg, #D4AF37, #F5D061)",
            color: "#0f0f0f",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          {loading ? "Réservation en cours..." : "Confirmer la réservation"}
        </Button>
      )}
    </Box>
  );
};

export default Booking;
