import { Box, Container, Typography, Grid, Button } from "@mui/material";
import heroImage from "../assets/images/hero.png";
import valueImage from "../assets/images/ai.png";
import { useNavigate } from "react-router-dom";
const valueData = [
  {
    title: "Organizations",
    points: [
      "Want to save cost on consultants",
      "Want to save costs on Employees",
      "Want Real - Time solutions",
      "Want to optimize processes",
      "Want access to the latest thinking",
    ],
  },
  {
    title: "Employees",
    points: [
      "Want to be more productive",
      "Want to be more effective & efficient",
      "Want best - practice solutions",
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

const Home = () => {
  const navigate = useNavigate()
  return (
    <Box sx={{ backgroundColor: "#0B0B0B", color: "#fff" }}>

      {/* ================= HERO SECTION ================= */}
      <Container maxWidth="lg" sx={{ py: 14 }}>
        <Grid container spacing={6} alignItems="center">

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography sx={{ fontSize: { xs: 36, md: 56 }, fontWeight: 800, mb: 3 }}>
              Welcome To Ask Milo
            </Typography>

            <Typography sx={{ color: "#B3B3B3", lineHeight: 1.8, mb: 4 }}>
              The most comprehensive generative AI consulting solution
              in the market. We have leveraged the world’s best consulting
              solutions and developed an extensive list of curated AI prompts.
            </Typography>

            <Button sx={primaryBtn} onClick={() => navigate("/pricing")}>
              Get Started Today
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box component="img" src={heroImage} alt="Hero" sx={{ width: "100%" }} />
          </Grid>

        </Grid>
      </Container>

      {/* ================= OUR SOLUTION ================= */}
      <Box sx={{ py: 12, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography sx={{ fontSize: 36, fontWeight: 700, mb: 2 }}>
            Our Solution
          </Typography>
          <Typography sx={{ color: "#B3B3B3" }}>
            Welcome to Ask Milo – Your World Class Consultant On Call – all the time
          </Typography>
        </Container>
      </Box>

      {/* ================= AI PROMPT SECTION ================= */}
      <Container maxWidth="lg" sx={{ py: 8, textAlign: "center" }}>
        <Typography sx={sectionTitle}>
          ✨ How our AI Prompt Generator Works
        </Typography>
        <Typography sx={{sectionDesc, textAlign: "center",py:8}}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </Typography>
       
        <Button sx={primaryBtn} onClick={() => navigate("/login")}>
          Try it for free
          </Button>
      </Container>

      {/* ================= COLLECTION SECTION ================= */}
      <Container maxWidth="lg" sx={{ py: 8, textAlign: "center" }}>
        <Typography sx={sectionTitle}>
          ✨ Collection of Best Prompts
        </Typography>
        <Typography sx={{sectionDesc,alignItems: "center",py:8}}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </Typography>
        <Button sx={primaryBtn}onClick={() => navigate("/pricing")}>Browse our collections</Button>
      </Container>

      {/* ================= VIDEO SECTION ================= */}
  <Box sx={{ py: 14 }}>
  <Container maxWidth="lg" sx={{ textAlign: "center" }}>

    <Typography sx={{ fontSize: 36, fontWeight: 700, mb: 2 }}>
      How it Works
    </Typography>

    <Typography sx={{ color: "#B3B3B3", mb: 6 }}>
      Watch how Ask Milo transforms your workflow with AI-powered consulting.
    </Typography>

    <Box
      sx={{
        position: "relative",
        paddingTop: "56.25%",
        borderRadius: 4,
        overflow: "hidden",
        boxShadow: "0 0 60px rgba(166,196,55,0.25)",
        border: "1px solid rgba(166,196,55,0.2)",
      }}
    >
      <Box
        component="iframe"
        src="https://www.youtube.com/embed/Z8AmfAQ6OSs?autoplay=1&mute=1&loop=1&playlist=Z8AmfAQ6OSs&controls=0"
        title="Ask Milo Concept Video"
          allow="autoplay; encrypted-media"
        allowFullScreen
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: "none",
        }}
      />
    </Box>

  </Container>
</Box>


      {/* ================= VALUE SECTION ================= */}
      <Box sx={{ py: 14 }}>
        <Container maxWidth="lg">

          <Box sx={{ textAlign: "center", mb: 10 }}>
            <Typography sx={{ fontSize: 36, fontWeight: 700, mb: 2 }}>
              What value Will Ask Milo Bring To You
            </Typography>
            <Typography sx={{ color: "#B3B3B3" }}>
              How Ask Milo useful, Lorem Ipsum is simply dummy text.
            </Typography>
          </Box>

          <Grid container spacing={8}>

            <Grid size={{ xs: 12, md: 8 }}>
              <Grid container spacing={8}>
                {valueData.map((item, index) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={index}>
                    <Typography sx={{ fontSize: 22, fontWeight: 700, mb: 3 }}>
                      {item.title}
                    </Typography>

                    {item.points.map((point, i) => (
                      <Typography key={i} sx={{ color: "#B3B3B3", mb: 1.5 }}>
                        • {point}
                      </Typography>
                    ))}

                    <Button sx={{ ...primaryBtn, mt: 4 }} onClick={() => navigate("/login")}>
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
                }}
              />
            </Grid>

          </Grid>

        </Container>
      </Box>

    </Box>
  );
};

const sectionTitle = {
  fontSize: 28,
  fontWeight: 700,
  mb: 2,
};

const sectionDesc = {
  color: "#B3B3B3",
  mb: 4,
  lineHeight: 1.8,
  maxWidth: "800px",
};

const primaryBtn = {
  backgroundColor: "#A6C437",
  color: "#000",
  px: 4,
  py: 1.5,
  borderRadius: 2,
  fontWeight: 600,
  "&:hover": { backgroundColor: "#8FAE2D" },
};

export default Home;
