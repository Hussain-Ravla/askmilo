import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
} from "@mui/material";

import logo from "../assets/images/about.png";

const Contact = () => {
  return (
    <Box sx={{ backgroundColor: "#0B0B0B", color: "#FFFFFF" }}>

      {/* ================= TOP SECTION ================= */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Grid container spacing={8} alignItems="center">

          {/* LEFT SIDE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ maxWidth: "500px" }}>

              <Box
                component="img"
                src={logo}
                alt="logo"
                sx={{
                  width: 90,
                  mb: 4,
                  borderRadius: 2,
                  boxShadow: "0 0 20px rgba(166,196,55,0.2)"
                }}
              />

              <Typography
                sx={{
                  fontSize: { xs: "30px", md: "36px" },
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Contact Us
              </Typography>

              <Typography
                sx={{
                  color: "#B3B3B3",
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                Ask Milo helps businesses and professionals unlock powerful
                insights using AI-driven consulting tools available 24/7.
              </Typography>

              <Typography
                sx={{
                  color: "#A6C437",
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                Contact Info :
              </Typography>

              <Typography sx={{ color: "#B3B3B3", mb: 1 }}>
                ✉ hello@askmilo.ai
              </Typography>

              <Typography sx={{ color: "#B3B3B3" }}>
                📍 Global AI Consulting Platform
              </Typography>

            </Box>
          </Grid>

          {/* RIGHT SIDE FORM */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box>

              <Typography
                sx={{
                  fontSize: { xs: "28px", md: "32px" },
                  fontWeight: 700,
                  mb: 4,
                  color: "#A6C437",
                }}
              >
                Connect With Us
              </Typography>

              <TextField
                fullWidth
                label="Full Name"
                placeholder="Full name in here"
                variant="outlined"
                sx={inputStyle}
              />

              <TextField
                fullWidth
                label="Email Address"
                placeholder="Your email address in here"
                variant="outlined"
                sx={{ ...inputStyle, mt: 3 }}
              />

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Message"
                placeholder="Write your message"
                variant="outlined"
                sx={{ ...inputStyle, mt: 3 }}
              />

              <Button
                fullWidth
                sx={{
                  mt: 4,
                  backgroundColor: "#A6C437",
                  color: "#000",
                  fontWeight: 600,
                  py: 1.5,
                  borderRadius: "10px",
                  transition: "0.3s",
                  "&:hover": {
                    backgroundColor: "#8FAE2D",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 20px rgba(166,196,55,0.35)"
                  },
                }}
              >
                Submit
              </Button>

            </Box>
          </Grid>

        </Grid>
      </Container>

      {/* ================= SUBSCRIBE SECTION ================= */}
      <Container maxWidth="lg" sx={{ pb: 12 }}>
        <Paper
          sx={{
            backgroundColor: "#111111",
            borderRadius: 3,
            p: 6,
            transition: "0.3s",
            "&:hover": {
              boxShadow: "0 0 25px rgba(166,196,55,0.25)"
            }
          }}
        >
          <Grid container spacing={4} alignItems="center">

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                sx={{ fontSize: "28px", fontWeight: 700, mb: 2 }}
              >
                Subscribe for more info!
              </Typography>

              <Typography sx={{ color: "#B3B3B3" }}>
                Stay updated with new AI features and updates from Ask Milo.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: "flex", gap: 2 }}>

                <TextField
                  fullWidth
                  placeholder="Enter your email"
                  variant="outlined"
                  sx={inputStyle}
                />

                <Button
                  sx={{
                    backgroundColor: "#A6C437",
                    color: "#000",
                    px: 4,
                    borderRadius: 2,
                    fontWeight: 600,
                    transition: "0.3s",
                    "&:hover": {
                      backgroundColor: "#8FAE2D",
                      boxShadow: "0 8px 20px rgba(166,196,55,0.35)"
                    },
                  }}
                >
                  Subscribe
                </Button>

              </Box>
            </Grid>

          </Grid>
        </Paper>
      </Container>

    </Box>
  );
};

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    color: "#FFFFFF",
    backgroundColor: "#111111",
    borderRadius: "10px",
    "& fieldset": {
      borderColor: "#2A2A2A",
    },
    "&:hover fieldset": {
      borderColor: "#A6C437",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#A6C437",
      boxShadow: "0 0 8px rgba(166,196,55,0.4)"
    }
  },
  "& .MuiInputLabel-root": {
    color: "#B3B3B3",
  },
};

export default Contact;