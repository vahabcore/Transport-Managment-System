import React, { useState } from "react";
import {
  Button,
  TextField,
  Grid,
  Typography,
  Paper,
  Box,
  Container,
  InputAdornment,
} from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { styled } from "@mui/system";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axios";

// Fullscreen root with background image
const Root = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  width: "100%",
  backgroundImage: "url(https://thumbs.dreamstime.com/b/empty-wooden-table-vibrant-outdoor-market-background-ambiance-340142885.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(2),
}));

// Styled Paper for form
const FormContainer = styled(Paper)(({ theme }) => ({
  maxWidth: "500px",
  width: "100%",
  padding: theme.spacing(4),
  backgroundColor: "rgba(255,255,255,0.9)",
  borderRadius: theme.spacing(1.5),
  boxShadow: theme.shadows[4],
}));

const WelcomeTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  textAlign: "center",
  color: "#2c3e50",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  marginBottom: theme.spacing(3),
  textAlign: "center",
  color: theme.palette.primary.main,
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
  textTransform: "none",
  boxShadow: theme.shadows[2],
  backgroundColor: theme.palette.primary.main,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    boxShadow: theme.shadows[4],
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

const Login = () => {
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/login", { phoneOrEmail, password });
      const { token, user } = response.data;
      localStorage.setItem("token", token);
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userId", user.id);
      window.location.href = "/home";
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred");
    }
  };

  return (
    <Root>
      <Container sx={{ display: 'flex', justifyContent: 'center' }}>
        <FormContainer>
          <WelcomeTitle variant="h5">
            <LocalShippingIcon sx={{ mr: 1, fontSize: 32, color: '#1976d2' }} />
            Welcome to Market Yard Transport System
          </WelcomeTitle>
          <Title variant="h4">Login</Title>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <form onSubmit={handleSubmit} noValidate>
            <Grid container spacing={2}>
              <Grid item size={12}>
                <TextField
                  label="Phone or Email"
                  variant="outlined"
                  fullWidth
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  required
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {phoneOrEmail.includes('@') ? <EmailIcon /> : <PersonIcon />}
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item size={12}>
                <TextField
                  label="Password"
                  variant="outlined"
                  type="password"
                  fullWidth
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item size={12}>
                <SubmitButton type="submit" fullWidth variant="contained">
                  Login
                </SubmitButton>
              </Grid>
            </Grid>
          </form>
          <Link to="/signUp">
            <RegisterLink>Don't have an account? Register here</RegisterLink>
          </Link>
        </FormContainer>
      </Container>
    </Root>
  );
};

export default Login;
