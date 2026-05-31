import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Box } from "@mui/material";

const ProtectedLayout = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)",
      }}
    >
      <Navbar />
      <Outlet />
    </Box>
  );
};

export default ProtectedLayout;
