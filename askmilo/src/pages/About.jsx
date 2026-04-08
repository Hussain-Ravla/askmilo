import { Box, Container, Typography, Grid, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import aboutimage from "../assets/images/hero.png";
import valueImage from "../assets/images/ai.png";

const valueData = [
  {
    title: "Organizations",
    points: [
      "Want to save cost on consultants",
      "Want to save costs on Employees",
      "Want Real-Time solutions",
      "Want to optimize processes",
      "Want access to the latest thinking",
    ],
  },
  {
    title: "Employees",
    points: [
      "Want to be more productive",
      "Want to be more effective & efficient",
      "Want best-practice solutions",
      "Want to remain relevant",
    ],
  },
  {
    title: "Subscriber Value",
    points: [
      "Enable subscribers to generate consultant-level content instantly",
      "Export content as PDF, GIF, Jira, Miro etc.",
    ],
  },
  {
    title: "Students",
    points: [
      "Want the latest research at fingertips",
      "Want guidance on studied topics",
      "Prepare themselves for future",
    ],
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* SECTION 1 */}
      <Box
        sx={{
          backgroundColor: "#0B0B0B",
          color: "#FFFFFF",
          py: { xs: 10, md: 14 },
        }}
      >
        <Container maxWidth="md">
          <Box textAlign="center">

            <Typography
              sx={{
                color: "#A3A3A3",
                fontSize: "14px",
                letterSpacing: "2px",
                fontWeight: 500,
                mb: 3,
              }}
            >
              WHY ASK MILO?
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "32px", md: "48px" },
                fontWeight: 700,
                lineHeight: 1.2,
                mb: 4,
              }}
            >
              Your AI Business Partner
            </Typography>

            <Typography
              sx={{
                color: "#A3A3A3",
                fontSize: "18px",
                lineHeight: 1.8,
                maxWidth: "700px",
                mx: "auto",
              }}
            >
              Ask Milo helps entrepreneurs and professionals make smarter
              decisions using AI-powered insights — available 24/7.
            </Typography>

          </Box>
        </Container>
      </Box>

      {/* SECTION 2 - SIDE BY SIDE */}
      <Box
        sx={{
          backgroundColor: "#0B0B0B",
          color: "#FFFFFF",
          py: 14,
        }}
      >
        <Container maxWidth="lg">

          <Grid container spacing={6} alignItems="center">

            {/* LEFT IMAGE */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="img"
                src={aboutimage}
                alt="Business AI"
                sx={{
                  width: "100%",
                  maxWidth: "500px",
                  borderRadius: 3,
                  boxShadow: "0 0 40px rgba(166,196,55,0.25)",
                  transition: "0.4s",
                  "&:hover": {
                    transform: "scale(1.03)",
                  },
                }}
              />
            </Grid>

            {/* RIGHT TEXT */}
            <Grid size={{ xs: 12, md: 6 }}>

              <Typography
                sx={{
                  fontSize: { xs: "26px", md: "38px" },
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Built for Modern Businesses
              </Typography>

              <Typography
                sx={{
                  color: "#A3A3A3",
                  fontSize: "18px",
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                Milo integrates seamlessly into your workflow, helping you
                analyze performance, understand customer behavior, and
                optimize strategy using real-time AI intelligence.
              </Typography>

              <Button
                sx={primaryBtn}
                onClick={() => navigate("/pricing")}
              >
                Explore Plans
              </Button>

            </Grid>

          </Grid>

        </Container>
      </Box>

      {/* VALUE SECTION */}
      <Box
        sx={{
          py: 14,
          backgroundColor: "#0B0B0B",
          color: "#FFFFFF",
        }}
      >
        <Container maxWidth="lg">

          <Box sx={{ textAlign: "center", mb: 10 }}>
            <Typography sx={{ fontSize: 36, fontWeight: 700, mb: 2 }}>
              What Value Will Ask Milo Bring To You
            </Typography>

            <Typography sx={{ color: "#B3B3B3" }}>
              Discover how Ask Milo enhances productivity and decision making.
            </Typography>
          </Box>

          <Grid container spacing={8}>

            <Grid size={{ xs: 12, md: 8 }}>
              <Grid container spacing={8}>

                {valueData.map((item, index) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={index}>

                    <Typography
                      sx={{
                        fontSize: 22,
                        fontWeight: 700,
                        mb: 3,
                      }}
                    >
                      {item.title}
                    </Typography>

                    {item.points.map((point, i) => (
                      <Typography
                        key={i}
                        sx={{
                          color: "#B3B3B3",
                          mb: 1.5,
                        }}
                      >
                        • {point}
                      </Typography>
                    ))}

                    <Button
                      sx={{ ...primaryBtn, mt: 4 }}
                      onClick={() => navigate("/signup")}
                    >
                      Let’s Start
                    </Button>

                  </Grid>
                ))}

              </Grid>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                component="img"
                src={valueImage}
                alt="AI Value"
                sx={{
                  width: "100%",
                  borderRadius: 4,
                  boxShadow: "0 0 40px rgba(166,196,55,0.2)",
                  transition: "0.4s",
                  "&:hover": {
                    transform: "scale(1.03)",
                  },
                }}
              />
            </Grid>

          </Grid>

        </Container>
      </Box>
    </>
  );
};

const primaryBtn = {
  backgroundColor: "#A6C437",
  color: "#000",
  px: 4,
  py: 1.5,
  borderRadius: 2,
  fontWeight: 600,
  transition: "0.3s",
  "&:hover": {
    backgroundColor: "#8FAE2D",
    transform: "translateY(-2px)",
    boxShadow: "0 10px 25px rgba(166,196,55,0.35)",
  },
};

export default About;