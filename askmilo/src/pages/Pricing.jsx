import { useState } from "react";
import { Box, Container, Typography, Grid, Button, Paper, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";

const plans = [
  { title: "1 to 5 Seats", monthly: 499 },
  { title: "6 to 49 Seats", monthly: 399 },
  { title: "50+ Seats", monthly: 299 },
  { title: "Students", monthly: 199 },
  { title: "Consultants", monthly: 499 },
];

const PricingCard = ({ title, price, isYearly, navigate }) => (
  <Box
    sx={{
      backgroundColor: "#0E0E0E",
      borderRadius: "20px",
      p: 4,
      border: "1px solid #1C1C1C",
      minHeight: 420,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      transition: "all 0.35s ease",
      "&:hover": {
        border: "1px solid #A6C437",
        boxShadow: "0 0 30px rgba(166,196,55,0.35)",
        transform: "translateY(-8px) scale(1.02)",
      },
    }}
  >
    <Box>
      <Typography
        sx={{
          color: "#A6C437",
          fontSize: 20,
          fontWeight: 600,
          mb: 3,
          textAlign: "center",
        }}
      >
        {title}
      </Typography>

      <Box component="ul" sx={{ pl: 2 }}>
        {[1, 2, 3, 4].map((item) => (
          <li key={item} style={{ color: "#ccc", marginBottom: "12px" }}>
            Lorem Ipsum is simply dummy
          </li>
        ))}
      </Box>
    </Box>

    <Box textAlign="center">
      <Typography
        sx={{
          color: "#fff",
          fontSize: 26,
          fontWeight: 700,
          mt: 4,
        }}
      >
        ₹{price}
        <span style={{ fontSize: "14px", color: "#aaa" }}>
          /{isYearly ? "year" : "month"}
        </span>
      </Typography>

      <Button
        fullWidth
        onClick={() => navigate("/signup")}
        sx={{
          mt: 3,
          border: "1px solid #A6C437",
          color: "#A6C437",
          borderRadius: "10px",
          py: 1.2,
          fontWeight: 600,
          transition: "0.3s",
          "&:hover": {
            backgroundColor: "#A6C437",
            color: "#000",
            boxShadow: "0 8px 20px rgba(166,196,55,0.35)",
          },
        }}
      >
        PURCHASE
      </Button>
    </Box>
  </Box>
);

export default function Pricing() {
  const [billing, setBilling] = useState("monthly");
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundColor: "#0B0B0B",
        py: 12,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="lg">

        {/* Heading */}
        <Box textAlign="center" mb={6}>
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 36 }}>
            Flexible Plan & Pricing
          </Typography>

          {/* Toggle */}
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Box
              sx={{
                position: "relative",
                width: 260,
                height: 50,
                backgroundColor: "#111",
                borderRadius: "50px",
                display: "flex",
                alignItems: "center",
                padding: "4px",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 4,
                  left: billing === "monthly" ? 4 : 130,
                  width: 126,
                  height: 42,
                  backgroundColor: "#A6C437",
                  borderRadius: "50px",
                  transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              <Box
                onClick={() => setBilling("monthly")}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  zIndex: 2,
                  fontWeight: 600,
                  color: billing === "monthly" ? "#000" : "#fff",
                  cursor: "pointer",
                }}
              >
                Monthly
              </Box>

              <Box
                onClick={() => setBilling("yearly")}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  zIndex: 2,
                  fontWeight: 600,
                  color: billing === "yearly" ? "#000" : "#fff",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                Yearly

                <Box
                  sx={{
                    position: "absolute",
                    top: -18,
                    right: 18,
                    backgroundColor: "#A6C437",
                    color: "#000",
                    fontSize: 10,
                    fontWeight: 700,
                    px: 1,
                    py: 0.3,
                    borderRadius: "6px",
                  }}
                >
                  20% OFF
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Pricing Cards */}
        <Grid container spacing={4} justifyContent="center">
          {plans.map((plan, index) => {
            const price =
              billing === "monthly"
                ? plan.monthly
                : Math.round(plan.monthly * 12 * 0.8);
  
            return (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <PricingCard
                  title={plan.title}
                  price={price}
                  isYearly={billing === "yearly"}
                  navigate={navigate}
                />
              </Grid>
            );
          })}
        </Grid>

        {/* Subscription Details */}
        <Box sx={{ mt: 12, textAlign: "center" }}>
          <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 32 }}>
            Subscription Details
          </Typography>

          <Typography sx={{ color: "#aaa", mb: 6 }}>
            Everything included in your plan
          </Typography>

          <Box sx={{ maxWidth: 800, margin: "0 auto", textAlign: "left" }}>
            <Typography sx={{ color: "#A6C437", fontWeight: 600, mb: 2 }}>
              ✨ The subscription will include:
            </Typography>

            <Typography sx={{ color: "#ccc", mb: 1 }}>
              • Full access to prepopulated prompts
            </Typography>

            <Typography sx={{ color: "#ccc", mb: 4 }}>
              • Ability to generate own prompts
            </Typography>

            <Typography sx={{ color: "#A6C437", fontWeight: 600, mb: 2 }}>
              ✨ The subscription will not include:
            </Typography>

            <Typography sx={{ color: "#ccc", mb: 1 }}>
              • Subscription to ChatGPT and other LLM platforms
            </Typography>

            <Typography sx={{ color: "#ccc" }}>
              • External AI platform subscriptions
            </Typography>
          </Box>
        </Box>

        {/* Subscribe Section */}
        <Container maxWidth="lg" sx={{ py: 12 }}>
          <Paper
            sx={{
              backgroundColor: "#111111",
              borderRadius: 3,
              p: 6,
            }}
          >
            <Grid container spacing={4} alignItems="center">

              <Grid size={{ xs: 12, md: 6 }}>
                <Typography sx={{ fontSize: 28, fontWeight: 700, mb: 2, color: "#fff" }}>
                  Subscribe for more info!
                </Typography>

                <Typography sx={{ color: "#B3B3B3" }}>
                  Stay updated with Ask Milo features and releases.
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
                      "&:hover": {
                        backgroundColor: "#8FAE2D",
                        boxShadow: "0 8px 20px rgba(166,196,55,0.35)",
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

      </Container>
    </Box>
  );
}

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
      boxShadow: "0 0 8px rgba(166,196,55,0.4)",
    },
  },
};