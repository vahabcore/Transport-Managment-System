import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Typography,
} from "@mui/material";
import { CgProfile } from "react-icons/cg";
import { IoIosLogOut } from "react-icons/io";

const Dashboard = () => {
  const [open, setOpen] = useState(true);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const role = localStorage.getItem("userRole"); // fetch from localStorage
    console.log(role);
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    window.location.href = "/";
  };

  const renderSidebarItems = () => {
    switch (userRole) {
      case "farmer":
        return (
          <>
            <ListItem button component={Link} to="/home">
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button component={Link} to="/manage-goods">
              <ListItemText primary="Add Goods" />
            </ListItem>
            <ListItem button component={Link} to="/view-traders">
              <ListItemText primary="View Traders" />
            </ListItem>
            <ListItem button component={Link} to="/view-transporters">
              <ListItemText primary="View Transporters" />
            </ListItem>
            <ListItem button component={Link} to="/requests">
              <ListItemText primary="View Your Bookings" />
            </ListItem>
            <ListItem button component={Link} to="/orders">
              <ListItemText primary="Order Requests" />
            </ListItem>
          </>
        );
      case "trader":
        return (
          <>
            <ListItem button component={Link} to="/home">
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button component={Link} to="/manage-goods">
              <ListItemText primary="Goods List" />
            </ListItem>
            <ListItem button component={Link} to="/orders">
              <ListItemText primary="Your Orders" />
            </ListItem>
            <ListItem button component={Link} to="/view-transporters">
              <ListItemText primary="View Transporters" />
            </ListItem>
            <ListItem button component={Link} to="/requests">
              <ListItemText primary="View Your Bookings" />
            </ListItem>
          </>
        );
      case "transporter":
        return (
          <>
            <ListItem button component={Link} to="/home">
              <ListItemText primary="Home" />
            </ListItem>
            <ListItem button component={Link} to="/requests">
              <ListItemText primary="Requests" />
            </ListItem>
            <ListItem button component={Link} to="/view-transporters">
              <ListItemText primary="Manage Your Vehicles" />
            </ListItem>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Drawer
        sx={{
          width: 250, // Increased width for better visibility
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 250, // Match width here as well
            boxSizing: "border-box",
            backgroundColor: "#f5f5f5",
            paddingTop: "20px", // Add padding at the top if necessary
            display: "flex",
            flexDirection: "column",
          },
        }}
        variant="permanent"
        anchor="left"
        open={open}
      >
        <Box sx={{ padding: 2 }}>
          <Typography
          
            variant="h6"
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: 2,
              color: "#333", // Add color to the text for better visibility
            }}
            
          >
            {userRole
              ? `${
                  userRole.charAt(0).toUpperCase() + userRole.slice(1)
                } Dashboard`
              : "Dashboard"}
          </Typography>
        </Box>

        {/* Sidebar List */}
        <List sx={{ flexGrow: 1 }}>{renderSidebarItems()}</List>

        {/* Profile and Logout Buttons */}
        <Box sx={{ marginTop: "auto" }}>
          <List>
            {/* Profile Button */}
            <ListItem
              button
              component={Link}
              to="/profile"
              sx={{
                padding: "10px 20px", // Adjust padding
                borderRadius: "8px", // Rounded corners
                backgroundColor: "#f0f0f0",
                display: "flex",
                alignItems: "center", // Ensure the icon and text are aligned vertically
                "&:hover": {
                  backgroundColor: "#e0e0e0", // Slightly darker background on hover
                  transition: "all 0.3s ease", // Smooth transition for hover effect
                },
              }}
            >
              {/* Profile Icon */}
              <CgProfile
                style={{
                  marginRight: "10px",
                  fontSize: "1.5rem",
                  color: "#333",
                }}
              />
              <ListItemText
                primary="Profile"
                sx={{
                  fontSize: "1rem", // Adjust font size
                  fontWeight: "700", // Set font weight
                  color: "#333", // Set text color
                  textAlign: "left", // Align text to the left
                }}
              />
            </ListItem>

            {/* Logout Button */}
            <ListItem
              button
              onClick={handleLogout}
              sx={{
                padding: "10px 20px", // Adjust padding
                width: "100%",
                backgroundColor: "#ff5252",
                color: "#fff",
                display: "flex",
                alignItems: "center", // Ensure the icon and text are aligned vertically
                "&:hover": { backgroundColor: "#ff1744" },
              }}
            >
              {/* Logout Icon */}
              <IoIosLogOut
                style={{
                  marginRight: "10px",
                  fontSize: "1.5rem",
                  color: "#fff",
                }}
              />
              <ListItemText
                primary="Logout"
                sx={{ textAlign: "left", color: "#fff" }} // Align text to the left and change text color to white
              />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Main Content */}
      {/* You can add main content here */}
    </Box>
  );
};

export default Dashboard;
