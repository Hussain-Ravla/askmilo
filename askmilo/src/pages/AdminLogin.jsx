import { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    try {

      const res = await fetch("http://localhost:5000/api/admin-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {

        alert("Admin login successful");

        localStorage.setItem("admin", JSON.stringify(data.admin));

        navigate("/admindashboard");

      } else {
        alert(data.message);
      }

    } catch (error) {
      alert("Server error");
    }

  };

  return (

    <Box sx={{ backgroundColor: "#0B0B0B", minHeight: "100vh", display: "flex", alignItems: "center" }}>

      <Container maxWidth="sm">

        <Box
          sx={{
            background: "#111",
            borderRadius: 3,
            p: 5
          }}
        >

          <Typography
            variant="h4"
            sx={{
              color: "#B4F000",
              fontWeight: "bold",
              mb: 4,
              textAlign: "center"
            }}
          >
            Admin Login
          </Typography>

          <TextField
            fullWidth
            label="Email"
            name="email"
            margin="normal"
            onChange={handleChange}
            sx={{
              "& .MuiOutlinedInput-root": {
                background: "#000",
                color: "#fff"
              },
              "& .MuiInputLabel-root": {
                color: "#888"
              }
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            onChange={handleChange}
            sx={{
              "& .MuiOutlinedInput-root": {
                background: "#000",
                color: "#fff"
              },
              "& .MuiInputLabel-root": {
                color: "#888"
              }
            }}
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleSubmit}
            sx={{
              mt: 3,
              background: "#B4F000",
              color: "#000",
              height: 48,
              fontWeight: "bold",
              "&:hover": {
                background: "#a3db00"
              }
            }}
          >
            LOGIN
          </Button>

        </Box>

      </Container>

    </Box>
  );
}