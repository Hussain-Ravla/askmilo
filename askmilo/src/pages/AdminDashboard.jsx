import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Button
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {

  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const admin = localStorage.getItem("admin");

    if (!admin) {
      navigate("/");
      return;
    }

    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });

  }, [navigate]);

  const deleteUser = async (id) => {

    if (!window.confirm("Delete this user?")) return;

    const res = await fetch(`http://localhost:5000/api/users/${id}`, {
      method: "DELETE"
    });

    const data = await res.json();

    if (res.ok) {

      setUsers(users.filter((user) => user._id !== id));

      alert("User deleted successfully");

    } else {

      alert(data.message);

    }

  };

  const handleLogout = () => {

    localStorage.removeItem("admin");

    navigate("/");

  };

  return (

    <Box sx={{ background: "#000", minHeight: "100vh", py: 8 }}>

      <Container maxWidth="md">

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 5
          }}
        >

          <Typography
            variant="h4"
            sx={{
              color: "#A6C61A",
              fontWeight: "bold"
            }}
          >
            Admin Dashboard
          </Typography>

          <Button
            variant="outlined"
            onClick={handleLogout}
            sx={{
              borderColor: "#A6C61A",
              color: "#fff"
            }}
          >
            Logout
          </Button>

        </Box>

        <Paper sx={{ background: "#111" }}>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell sx={{ color: "#A6C61A" }}>
                  Name
                </TableCell>

                <TableCell sx={{ color: "#A6C61A" }}>
                  Email
                </TableCell>

                <TableCell sx={{ color: "#A6C61A" }}>
                  Action
                </TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              {users.map((user) => (

                <TableRow key={user._id}>

                  <TableCell sx={{ color: "#fff" }}>
                    {user.name}
                  </TableCell>

                  <TableCell sx={{ color: "#fff" }}>
                    {user.email}
                  </TableCell>

                  <TableCell>

                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => deleteUser(user._id)}
                    >
                      Delete
                    </Button>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </Paper>

      </Container>

    </Box>
  );
}