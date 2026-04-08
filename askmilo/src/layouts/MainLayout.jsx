import { Outlet } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { Box } from "@mui/material";

export default function MainLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#0B0B0B",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />

      {/* IMPORTANT: NO Container here */}
      <Box sx={{ flex: 1, width: "100%" }}>
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
}