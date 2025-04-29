import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Grid,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  InputAdornment,
} from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import { styled } from "@mui/system";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";

// Root container with full-screen background
const Root = styled(Box)({
  minHeight: "100vh",
  width: "100%",
  backgroundImage:
    "url(https://thumbs.dreamstime.com/b/empty-wooden-table-vibrant-outdoor-market-background-ambiance-340142885.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
});

// Container for the form with responsive full width
const FormContainer = styled(Box)(({ theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.9)",
  backdropFilter: "blur(10px)",
  padding: theme.spacing(5),
  borderRadius: theme.spacing(1.5),
  width: "100%",
  maxWidth: "600px",
  boxShadow: "0 12px 24px rgba(0, 0, 0, 0.2)",
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(3),
  textAlign: "center",
  color: "#2c3e50",
}));

const ErrorMessage = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
  marginBottom: theme.spacing(2),
  fontSize: "0.9rem",
  textAlign: "center",
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
  padding: theme.spacing(1.5),
  fontSize: "1rem",
  borderRadius: theme.spacing(1),
  backgroundColor: theme.palette.primary.main,
  textTransform: "none",
  boxShadow: theme.shadows[3],
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    boxShadow: theme.shadows[6],
  },
}));
const RegisterLink = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(2),
  fontSize: "0.9rem",
  textAlign: "center",
  color: theme.palette.primary.main,
  textDecoration: "none",
  '&:hover': {
    textDecoration: 'underline',
  },
  display: 'block'
}));
const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "",
    address: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const cleaned = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: cleaned }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.phone.length < 10) {
      setError("Phone number must be 10 digits.");
      return;
    }
    try {
      await axiosInstance.post("/signup", formData);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <Root>
      <FormContainer>
        <Title variant="h4">Create Your Account</Title>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <form onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2}>
            {[
              { label: "Full Name", name: "name", icon: <PersonIcon /> },
              { label: "Phone", name: "phone", icon: <PhoneIcon />, helper: "10 digits" },
              { label: "Email", name: "email", icon: <EmailIcon /> },
              { label: "Password", name: "password", icon: <LockIcon />, type: "password" },
              { label: "Address", name: "address", icon: <HomeIcon /> },
            ].map(({ label, name, icon, helper, type }) => (
              <Grid item size={12} key={name}>
                <TextField
                  fullWidth
                  variant="outlined"
                  label={label}
                  name={name}
                  type={type || "text"}
                  value={formData[name]}
                  onChange={handleChange}
                  helperText={helper}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {icon}
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            ))}
            <Grid item size={12}>
              <FormControl fullWidth variant="outlined" required>
                <InputLabel id="role-label">Select Role</InputLabel>
                <Select
                  labelId="role-label"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  label="Select Role"
                  startAdornment={<WorkIcon sx={{ mr: 1 }} />}
                >
                  <MenuItem value="farmer">Farmer</MenuItem>
                  <MenuItem value="trader">Trader</MenuItem>
                  <MenuItem value="transporter">Transporter</MenuItem>
                </Select>
              </FormControl>
            </Grid>
           
          </Grid> <Grid item size={12}>
              <Button type="submit" color="primary" variant="contained" sx={{mt:2}} fullWidth>
                Sign Up
              </Button>
            </Grid>
        </form>
        <Link to="/">
            <RegisterLink>have an account? Login here</RegisterLink>
          </Link>
      </FormContainer>
    </Root>
  );
};

export default SignUp;
