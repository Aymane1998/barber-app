import { Box, Typography } from "@mui/material";

const Dashboard = () => {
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
      <Typography variant="h3" sx={{ color: "#D4AF37", fontWeight: 700 }}>
        Bienvenue sur le Dashboard ! 💈
      </Typography>
    </Box>
  );
};

export default Dashboard;
