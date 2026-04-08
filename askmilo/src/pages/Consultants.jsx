import { Box, Container, Typography, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import consultantImage from "../assets/images/cons.png";

const SectionBlock = ({ title, items }) => (
  <Box sx={{ mb: 7 }}>
    <Typography
      sx={{
        fontSize: 20,
        fontWeight: 700,
        mb: 3,
        color: "#A6C437",
      }}
    >
      ✦ {title}
    </Typography>

    {items.map((text, index) => (
      <Typography
        key={index}
        sx={{
          color: "#B3B3B3",
          mb: 2,
          lineHeight: 1.8,
        }}
      >
        {text}
      </Typography>
    ))}
  </Box>
);

const Consultants = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        backgroundColor: "#0B0B0B",
        color: "#fff",
        minHeight: "100vh",
        py: 12,
      }}
    >
      <Container maxWidth="lg">

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 8,
            alignItems: "flex-start",
          }}
        >

          {/* LEFT SIDE CONTENT */}
          <Box sx={{ flex: 1 }}>

            <Typography sx={{ fontSize: 36, fontWeight: 700, mb: 3 }}>
              Consultants Plan Details
            </Typography>

            <Typography sx={{ color: "#B3B3B3", mb: 6 }}>
              Our consultant plan provides advanced AI tools and consulting
              frameworks to help professionals guide businesses through
              AI adoption.
            </Typography>

            <Box sx={{ maxWidth: 800 }}>

              <SectionBlock
                title="Value-Added Solutions To Organisations:"
                items={[
                  "Monthly Ask Milo consultant support",
                  "Dedicated AI consultant allocation",
                  "Custom AI toolkit for organizations",
                  "AI strategy consulting and training",
                ]}
              />

              <SectionBlock
                title="The Consulting Solution Offers:"
                items={[
                  "Consultants can subscribe like normal users",
                  "Full toolkit to use with clients",
                ]}
              />

              <SectionBlock
                title="Affiliates and Advertising:"
                items={[
                  "Partner with AI tool providers",
                  "Affiliate opportunities",
                  "Advertising options on Ask Milo",
                ]}
              />

              <SectionBlock
                title="The subscription will include:"
                items={[
                  "Access to pre-built prompts",
                  "Ability to create custom prompts",
                ]}
              />

              <SectionBlock
                title="The subscription will not include:"
                items={[
                  "External AI subscriptions (ChatGPT etc)",
                  "Users must subscribe separately",
                ]}
              />

            </Box>

          </Box>

          {/* RIGHT SIDE STICKY PLAN CARD */}
          <Box
            sx={{
              width: { xs: "100%", md: 420 },
              position: "sticky",
              top: 120,
            }}
          >

            <Paper
              elevation={0}
              sx={{
                background: "linear-gradient(145deg,#111 0%,#0B0B0B 100%)",
                border: "1px solid rgba(166,196,55,0.25)",
                borderRadius: 4,
                p: 5,
                textAlign: "center",
              }}
            >

              <Box
                component="img"
                src={consultantImage}
                alt="Consultant Plan"
                sx={{
                  width: "100%",
                  maxWidth: 260,
                  mb: 3,
                }}
              />

              <Typography
                sx={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#A6C437",
                }}
              >
                Consultant Plan
              </Typography>

              <Typography sx={{ color: "#B3B3B3", mt: 2 }}>
                Complete toolkit for AI consultants.
              </Typography>

              <Typography
                sx={{
                  fontSize: 32,
                  fontWeight: 700,
                  mt: 4,
                  color : "#B3B3B3"
                }}
              >
                $499
                <span style={{ fontSize: 16, color: "#B3B3B3" }}>
                  {" "} /year
                </span>
              </Typography>

              <Button
                fullWidth
                onClick={() => navigate("/pricing")}
                sx={{
                  mt: 4,
                  backgroundColor: "#A6C437",
                  color: "#000",
                  py: 1.5,
                  fontWeight: 600,
                  borderRadius: 2,
                  "&:hover": {
                    backgroundColor: "#8FAE2D",
                  },
                }}
              >
                Purchase
              </Button>

              <Button
                fullWidth
                onClick={() => navigate("/signup")}
                sx={{
                  mt: 2,
                  border: "1px solid #A6C437",
                  color: "#A6C437",
                  py: 1.5,
                  borderRadius: 2,
                }}
              >
                7-Day Free Trial
              </Button>

            </Paper>

          </Box>

        </Box>

      </Container>
    </Box>
  );
};

export default Consultants;

