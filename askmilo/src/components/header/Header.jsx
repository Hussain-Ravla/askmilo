import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Pricing", path: "/pricing" },
  { label: "Consultants", path: "/consultants" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = localStorage.getItem("user");
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully");
    window.location.reload();
  };

  return (
    <Box sx={{ pt: 3 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            border: "1px solid #A6C61A",
            borderRadius: "999px",
            px: 3,
            py: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Typography
            component={NavLink}
            to="/"
            sx={{
              fontWeight: 700,
              color: "#A6C61A",
              textDecoration: "none",
              fontSize: "16px",
            }}
          >
            ASK MILO
          </Typography>

          {/* Navigation */}
          <Stack direction="row" spacing={3}>
            {navLinks.map((item) => (
              <Typography
                key={item.label}
                component={NavLink}
                to={item.path}
                sx={{
                  fontSize: "14px",
                  color: "#fff",
                  textDecoration: "none",
                  "&.active": {
                    color: "#A6C61A",
                  },
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Stack>

          {/* Actions */}
          <Stack direction="row" spacing={2} alignItems="center">

            {user ? (
              <>
                <AccountCircleIcon sx={{ color: "#A6C61A", fontSize: 30 }} />

                <Button
                  onClick={handleLogout}
                  sx={{
                    borderColor: "#A6C61A",
                    color: "#fff",
                    borderRadius: "999px",
                    px: 3,
                    textTransform: "none",
                    border: "1px solid #A6C61A"
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={NavLink}
                  to="/login"
                  variant="outlined"
                  sx={{
                    borderColor: "#A6C61A",
                    color: "#fff",
                    borderRadius: "999px",
                    px: 3,
                    textTransform: "none",
                  }}
                >
                  Login
                </Button>

                <Button
                  component={NavLink}
                  to="/signup"
                  variant="contained"
                  sx={{
                    backgroundColor: "#A6C61A",
                    color: "#000",
                    borderRadius: "999px",
                    px: 3,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#94b015",
                    },
                  }}
                >
                  Sign Up
                </Button>
              </>
            )}

          </Stack>
        </Box>
      </Container>
    </Box>
  );
}