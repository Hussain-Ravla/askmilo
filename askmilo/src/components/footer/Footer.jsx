import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import RedditIcon from "@mui/icons-material/Reddit";

export default function Footer() {
  return (
    <Box sx={{ mt: 10, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Typography sx={{ color: "#A6C61A", fontWeight: 700 }}>
              ASK MILO
            </Typography>

            <Typography sx={{ color: "#bdbdbd", fontSize: 14, mt: 1 }}>
              Lorem ipsum is simply dummy text of the printing and typesetting.
            </Typography>

            <Stack direction="row" spacing={1.5} mt={2}>
              {[FacebookIcon, TwitterIcon, YouTubeIcon, InstagramIcon, RedditIcon].map(
                (Icon, i) => (
                  <Box
                    key={i}
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: "#A6C61A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon sx={{ color: "#000", fontSize: 18 }} />
                  </Box>
                )
              )}
            </Stack>
          </Grid>

          {/* Links */}
          <Grid item xs={12} md={2}>
            <Typography sx={{ color: "#A6C61A", mb: 1 }}>
              Company Links
            </Typography>
            {["Knowledge Base", "Blogs", "Legal"].map((t) => (
              <Typography key={t} sx={{ color: "#fff", fontSize: 14, mb: 0.5 }}>
                {t}
              </Typography>
            ))}
          </Grid>

          <Grid item xs={12} md={2}>
            <Typography sx={{ color: "#A6C61A", mb: 1 }}>
              Useful Links
            </Typography>
            {["Privacy Policy", "Terms of Service", "AI - Policy"].map((t) => (
              <Typography key={t} sx={{ color: "#fff", fontSize: 14, mb: 0.5 }}>
                {t}
              </Typography>
            ))}
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography sx={{ color: "#A6C61A", mb: 1 }}>
              Contact Info
            </Typography>
            <Typography sx={{ color: "#fff", fontSize: 14 }}>
              hello@askmilo.ai
            </Typography>
            <Typography sx={{ color: "#fff", fontSize: 14 }}>
              Lorem Ipsum City, NV
            </Typography>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Typography
          sx={{
            textAlign: "center",
            color: "#9e9e9e",
            fontSize: 12,
            mt: 6,
          }}
        >
          © Ask Milo pvt ltd. All rights reserved 2024
        </Typography>
      </Container>
    </Box>
  );
}
