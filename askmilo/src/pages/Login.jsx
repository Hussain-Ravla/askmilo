import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  InputAdornment,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import GoogleIcon from "@mui/icons-material/Google";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import loginImage from "../assets/images/login.png";
import logo from "../assets/images/logo.png";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);

  const [form, setForm] = React.useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = React.useState({});

  const validate = () => {
    let temp = {};

    if (!form.email) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      temp.email = "Enter valid email";

    if (!form.password) temp.password = "Password is required";
    else if (form.password.length < 6)
      temp.password = "Minimum 6 characters";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };
  
const handleSubmit = async () => {
  if (!validate()) return;

  try {
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Logged in successfully");

      // save user
      localStorage.setItem("user", JSON.stringify(data.user));

      // redirect to home
      navigate("/", { replace: true });

      // refresh page so navbar updates
      window.location.reload();

    } else {
      alert(data.message);
    }

  } catch (error) {
    console.error(error);
    alert("Server error");
  }
};
  return (
    <Box sx={{ backgroundColor: "#0B0B0B", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">

          {/* IMAGE */}
          <Grid item xs={12} md={6}>
            <Box sx={{ textAlign: "center" }}>
              <Box
                component="img"
                src={loginImage}
                alt="login"
                sx={{ width: "100%", maxWidth: 450 }}
              />
            </Box>
          </Grid>

          {/* FORM */}
          <Grid item xs={12} md={6} display="flex" justifyContent="center">
            <Box sx={{ width: "100%", maxWidth: 420 }}>
              <Box component="img" src={logo} alt="logo" sx={{ width: 60, mb: 2 }} />

              <Typography variant="h4" sx={titleStyle}>
                Login
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>

                <TextField
                  fullWidth
                  type="email"
                  label="Email address"
                  margin="normal"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  error={!!errors.email}
                  helperText={errors.email}
                  sx={textFieldStyle}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  margin="normal"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  error={!!errors.password}
                  helperText={errors.password}
                  sx={textFieldStyle}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          sx={{ color: "#aaa" }}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  sx={primaryButton}
                >
                  LOGIN
                </Button>

               

              </Box>

              <Typography sx={linkText}>
                Don’t have an account?{" "}
                <span onClick={() => navigate("/signup")} style={linkStyle}>
                  Sign Up
                </span>
              </Typography>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

const titleStyle = {
  color: "#B4F000",
  fontWeight: "bold",
  mb: 3,
};

const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#111",
    borderRadius: "8px",
    color: "white",
  },
  "& .MuiInputLabel-root": {
    color: "#888",
  },
};

const primaryButton = {
  mt: 3,
  backgroundColor: "#B4F000",
  color: "#000",
  fontWeight: "bold",
  height: 48,
  "&:hover": {
    backgroundColor: "#a3db00",
  },
};

const secondaryButton = {
  mt: 2,
  borderColor: "#333",
  color: "white",
  height: 48,
  "&:hover": {
    borderColor: "#B4F000",
  },
};

const linkText = {
  mt: 3,
  textAlign: "center",
  color: "#aaa",
};

const linkStyle = {
  color: "#B4F000",
  cursor: "pointer",
};

export default Login;

