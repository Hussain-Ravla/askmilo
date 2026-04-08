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
import signupImage from "../assets/images/login.png";
import logo from "../assets/images/logo.png";

const Signup = () => {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = React.useState(false);

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = React.useState({});

  const validate = () => {

    let temp = {};

    if (!form.name) temp.name = "Name is required";

    if (!form.email) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      temp.email = "Enter valid email";

    if (!form.password) temp.password = "Password required";
    else if (form.password.length < 6)
      temp.password = "Minimum 6 characters";

    if (!form.confirmPassword)
      temp.confirmPassword = "Confirm your password";
    else if (form.password !== form.confirmPassword)
      temp.confirmPassword = "Passwords do not match";

    setErrors(temp);

    return Object.keys(temp).length === 0;

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    try {

      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {

        alert("Registration Successful");

        navigate("/login");

      } else {

        alert(data.message);

      }

    } catch (error) {

      alert("Server error");

    }

  };

  return (
    <Box sx={{ backgroundColor: "#0B0B0B", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">

        <Grid container spacing={6} alignItems="center">

          <Grid item xs={12} md={6}>
            <Box sx={{ textAlign: "center" }}>
              <Box
                component="img"
                src={signupImage}
                alt="signup"
                sx={{ width: "100%", maxWidth: 450 }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={6} display="flex" justifyContent="center">

            <Box sx={{ width: "100%", maxWidth: 420 }}>

              <Box
                component="img"
                src={logo}
                alt="logo"
                sx={{ width: 60, mb: 2 }}
              />

              <Typography variant="h4" sx={titleStyle}>
                Sign Up
              </Typography>

              <Box component="form" onSubmit={handleSubmit}>

                <TextField
                  fullWidth
                  label="Name"
                  margin="normal"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  error={!!errors.name}
                  helperText={errors.name}
                  sx={textFieldStyle}
                />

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
                          onClick={() =>
                            setShowPassword(!showPassword)
                          }
                          sx={{ color: "#aaa" }}
                        >
                          {showPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  fullWidth
                  label="Confirm Password"
                  type={showPassword ? "text" : "password"}
                  margin="normal"
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      confirmPassword: e.target.value,
                    })
                  }
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  sx={textFieldStyle}
                />

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  sx={primaryButton}
                >
                  SIGN UP
                </Button>

                <Button
                  fullWidth
                  startIcon={<GoogleIcon />}
                  variant="outlined"
                  sx={secondaryButton}
                >
                  Sign up with Google
                </Button>

              </Box>

              <Typography sx={linkText}>
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/login")}
                  style={linkStyle}
                >
                  Sign In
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

export default Signup;