import React, { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Box,
  Modal,
  TextField,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { CgProfile } from "react-icons/cg";

import axiosInstance from "../api/axios";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [updatedUser, setUpdatedUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const fetchUserProfile = async () => {
    try {
      const id = localStorage.getItem("id");
      const response = await axiosInstance.get(`/getUserById/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      // Set the user data for display and pre-fill the modal
      setUser(response.data.user);
      setUpdatedUser(response.data.user); // Pre-fill form with existing user data
    } catch (error) {
      console.error("Error fetching user profile", error);
    }
  };

  // Fetch user data from API
  useEffect(() => {
    

    fetchUserProfile();
  }, []); // This ensures that data is fetched only once when component mounts

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUpdatedUser({ ...updatedUser, [name]: value });
  };

  const handleSaveProfile = async () => {
    try {
      const id = localStorage.getItem("id");
      const response = await axiosInstance.patch(
        `/updateUser/${id}`,
        updatedUser,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setUser(response.data); // Update the user state with updated info
      setUpdatedUser(response.data); // Update form with new profile data
      setOpenModal(false); // Close modal after saving
      fetchUserProfile();
    } catch (error) {
      console.error("Error updating user profile", error);
    }
  };

  return (
    <Box
      sx={{
        padding: 4,
        maxWidth: "900px",
        margin: "auto",
        backgroundColor: "#f4f4f9",
        borderRadius: 2,
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
        textAlign="center"
        color="primary"
      >
        <CgProfile style={{ marginRight: "10px" }} /> Profile
      </Typography>

      {/* Display User Profile */}
      {user && (
        <Card sx={{ marginBottom: 3, boxShadow: 3, borderRadius: 2 }}>
          <CardContent>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Typography variant="h6" color="textPrimary">
                  <strong>Name:</strong> {user.name}
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  <strong>Email:</strong> {user.email}
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  <strong>Phone:</strong> {user.phone}
                </Typography>
                <Typography variant="body1" color="textSecondary">
                  <strong>Address:</strong> {user.address}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {/* Edit Profile Button */}
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleOpenModal}
          sx={{
            padding: "12px 36px",
            fontSize: "16px",
            borderRadius: 2,
            boxShadow: 2,
            "&:hover": {
              backgroundColor: "#1976d2", // Darker blue on hover
            },
          }}
        >
          Edit Profile
        </Button>
      </Box>

      {/* Modal for Editing Profile */}
      <Modal open={openModal} onClose={handleCloseModal}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "white",
            padding: 4,
            borderRadius: 3,
            boxShadow: 24,
            minWidth: "400px",
            maxWidth: "600px",
          }}
        >
          <Typography variant="h6" mb={3} textAlign="center" color="primary">
            Edit Profile
          </Typography>

          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            value={updatedUser.name}
            onChange={handleInputChange}
            name="name"
            sx={{ mb: 2 }}
          />
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            value={updatedUser.email}
            onChange={handleInputChange}
            name="email"
            sx={{ mb: 2 }}
            disabled
          />
          <TextField
            label="Phone"
            variant="outlined"
            fullWidth
            value={updatedUser.phone}
            onChange={handleInputChange}
            name="phone"
            sx={{ mb: 2 }}
          />
          <TextField
            label="Address"
            variant="outlined"
            fullWidth
            value={updatedUser.address}
            onChange={handleInputChange}
            name="address"
            sx={{ mb: 3 }}
          />

          {/* Modal Buttons */}
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveProfile}
              sx={{
                padding: "10px 30px",
                fontWeight: "bold",
                borderRadius: 2,
                boxShadow: 2,
                "&:hover": {
                  backgroundColor: "#1976d2",
                },
              }}
            >
              Save
            </Button>
            <Button
              variant="outlined"
              onClick={handleCloseModal}
              sx={{
                padding: "10px 30px",
                fontWeight: "bold",
                borderRadius: 2,
                borderColor: "#1976d2",
                "&:hover": {
                  borderColor: "#0d47a1",
                  backgroundColor: "#e3f2fd",
                },
              }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default UserProfile;
