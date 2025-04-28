import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";

import Dashboard from "./Dashboard"; // Sidebar
import axiosInstance from "../api/axios";
import { PieChart } from "@mui/x-charts"; // <-- Correct import

const Home = () => {
  const [userRole, setUserRole] = useState("");
  const [user, setUser] = useState({});
  const [delivered, setDelivered] = useState(0);
  const [pending, setPending] = useState(0);
  const [accepted, setAccepted] = useState(0);
  const [shipped, setShipped] = useState(0);
  const [cancelled, setCancelled] = useState(0);
  const [TotalTransReq, setTotalTransReq] = useState(0);
  const [cancelledTransReq, setCancelledTransReq] = useState(0);
  const [pendingTransReq, setPendingTransReq] = useState(0);
  const [complitedTransReq, setComplitedTransReq] = useState(0);
  const [AcceptedTransReq, setAcceptedTransReq] = useState(0);

  useEffect(() => {
    fetchUser();
    const role = localStorage.getItem("userRole");
    setUserRole(role);
  }, []);

const fetchUser = async () => {
  try {
    const id = localStorage.getItem("id");
    const role = localStorage.getItem("userRole");
    setUserRole(role); // set userRole correctly

    // Fetch user data separately
    const userRes = await axiosInstance.get(`/getUserById/${id}`);
    setUser(userRes.data.user);

    // Temporary counters
    let pendingCount = 0;
    let acceptedCount = 0;
    let shippedCount = 0;
    let deliveredCount = 0;
    let cancelledCount = 0;

    // Handle farmer role
    if (role === "farmer") {
      // Fetch purchase orders for farmer
      const url = `/getPurchaseOrdersByFarmer/${id}`;
      const res = await axiosInstance.get(url);
      const AllOrders = res.data.purchaseOrders || [];

      // Process farmer orders
      AllOrders.forEach((order) => {
        if (order.status === "pending") {
          pendingCount++;
        } else if (order.status === "confirmed") {
          acceptedCount++;
        } else if (order.status === "shipped") {
          shippedCount++;
        } else if (order.status === "delivered") {
          deliveredCount++;
        } else {
          cancelledCount++;
        }
      });
    }

    // Handle trader role
    if (role === "trader") {
      // Fetch purchase orders for trader
      const url = `/trader-purchase-orders/${id}`;
      const res = await axiosInstance.get(url);
      const AllOrders = res.data.purchaseOrders || [];

      // Process trader orders
      AllOrders.forEach((order) => {
        if (order.status === "pending") {
          pendingCount++;
        } else if (order.status === "confirmed") {
          acceptedCount++;
        } else if (order.status === "shipped") {
          shippedCount++;
        } else if (order.status === "delivered") {
          deliveredCount++;
        } else {
          cancelledCount++;
        }
      });
    }

    // Handle transporter role
    if (role === "transporter") {
      // Fetch transport requests for transporter
      const transReq = await axiosInstance.get(
        `/getBookingsByTransporterId/${id}`
      );
      const AllTransReq = transReq.data.bookings || [];

      let TotalTransReqCount = 0;
      let pendingTransReqCount = 0;
      let complitedTransReqCount = 0;
      let acceptedTransReqCount = 0;
      let cancelledTransReqCount = 0;

      AllTransReq.forEach((order) => {
        if (order.bookingStatus === "pending") {
          pendingTransReqCount++;
        } else if (order.bookingStatus === "accepted") {
          acceptedTransReqCount++;
        } else if (order.bookingStatus === "cancelled") {
          cancelledTransReqCount++;
        } else if (order.bookingStatus === "complited") {
          complitedTransReqCount++;
        }
        TotalTransReqCount++;
      });

      setAcceptedTransReq(acceptedTransReqCount);
      setCancelledTransReq(cancelledTransReqCount);
      setComplitedTransReq(complitedTransReqCount);
      setPendingTransReq(pendingTransReqCount);
      setTotalTransReq(TotalTransReqCount);
    }

    // Set the counts for orders
    setPending(pendingCount);
    setAccepted(acceptedCount);
    setShipped(shippedCount);
    setDelivered(deliveredCount);
    setCancelled(cancelledCount);
  } catch (error) {
    console.log(error);
  }
};


  const data = [
    { label: "Pending Orders", value: pending },
    { label: "Accepted Orders", value: accepted },
    { label: "Cancelled Orders", value: cancelled },
    { label: "Shipped Orders", value: shipped },
    { label: "Delivered Orders", value: delivered },
  ];

  const renderHomeContent = () => {
    switch (userRole) {
      case "farmer":
        return (
          <Box
            sx={{
              backgroundColor: "#f4f4f9",
              p: 4,
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <Typography variant="h4" gutterBottom color="primary">
              Welcome Back, {user?.name}!
            </Typography>
            <Typography variant="body1" gutterBottom>
              You are logged in as <strong>{userRole}</strong>
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              "From farm to market, we move with trust."
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
              <PieChart
                series={[
                  {
                    data,
                    innerRadius: 60, // donut style
                    outerRadius: 120,
                    paddingAngle: 5,
                    cornerRadius: 5,
                  },
                ]}
                height={300}
                width={300}
              />
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Card sx={{ padding: 2, boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Manage Your Goods
                    </Typography>
                    <Link to="/manage-goods">
                      <Button fullWidth variant="contained" color="primary">
                        Go to Goods
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card sx={{ padding: 2, boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      View Order Requests
                    </Typography>
                    <Link to="/requests">
                      <Button fullWidth variant="contained" color="secondary">
                        View Requests
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Card sx={{ padding: 2, boxShadow: 2 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Contact Traders
                    </Typography>
                    <Link to="/view-traders">
                      <Button fullWidth variant="outlined" color="primary">
                        View Traders
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );
      case "trader":
        return (
          <Box
            sx={{
              p: 4,
              backgroundColor: "#f4f4f9",
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <Typography variant="h4" gutterBottom color="primary">
              Welcome Back, {user?.name}!
            </Typography>
            <Typography variant="body1" gutterBottom>
              Manage your goods list here.
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
              <PieChart
                series={[
                  {
                    data,
                    innerRadius: 60, // donut style
                    outerRadius: 120,
                    paddingAngle: 5,
                    cornerRadius: 5,
                  },
                ]}
                height={300}
                width={300}
              />
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Card sx={{ padding: 2, boxShadow: 2 }}>
                  <CardContent>
                    <Link to="/manage-goods">
                      <Button fullWidth variant="contained" color="primary">
                        Go to Goods List
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );
      case "transporter":
        return (
          <Box
            sx={{
              p: 4,
              backgroundColor: "#f4f4f9",
              borderRadius: 2,
              boxShadow: 3,
              maxWidth: "1200px",
              margin: "auto",
              mt: 4,
            }}
          >
            <Typography
              variant="h4"
              gutterBottom
              color="primary"
              textAlign="center"
              fontWeight="bold"
            >
              Welcome Back, {user?.name}!
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              textAlign="center"
              color="textSecondary"
            >
              View farmers and manage transport requests.
            </Typography>

            {/* Stats Cards */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ padding: 2, boxShadow: 3, borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="textSecondary">
                      Total Requests
                    </Typography>
                    <Typography variant="h5" color="primary">
                      {TotalTransReq}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ padding: 2, boxShadow: 3, borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="textSecondary">
                      Pending Requests
                    </Typography>
                    <Typography variant="h5" color="primary">
                      {pendingTransReq}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ padding: 2, boxShadow: 3, borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="textSecondary">
                      Completed Requests
                    </Typography>
                    <Typography variant="h5" color="primary">
                      {complitedTransReq}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ padding: 2, boxShadow: 3, borderRadius: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="textSecondary">
                      Accepted Requests
                    </Typography>
                    <Typography variant="h5" color="primary">
                      {AcceptedTransReq}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Buttons */}
            <Grid container spacing={2} mt={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Link to="/view-farmers" style={{ textDecoration: "none" }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    sx={{
                      padding: "12px",
                      fontSize: "16px",
                      borderRadius: 2,
                      "&:hover": {
                        backgroundColor: "#1976d2",
                        transform: "scale(1.05)",
                      },
                      boxShadow: 3,
                    }}
                  >
                    View Farmers
                  </Button>
                </Link>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Link to="/requests" style={{ textDecoration: "none" }}>
                  <Button
                    fullWidth
                    variant="contained"
                    color="secondary"
                    sx={{
                      padding: "12px",
                      fontSize: "16px",
                      borderRadius: 2,
                      "&:hover": {
                        backgroundColor: "#d32f2f",
                        transform: "scale(1.05)",
                      },
                      boxShadow: 3,
                    }}
                  >
                    View Requests
                  </Button>
                </Link>
              </Grid>
            </Grid>
          </Box>
        );
      default:
        return (
          <Box
            sx={{
              p: 4,
              backgroundColor: "#f4f4f9",
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <Typography variant="h4" gutterBottom>
              Welcome to the Market Yard Transportation System!
            </Typography>
            <Typography variant="body1">
              Please log in to get started.
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Dashboard />

      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: "background.default", p: 3 }}
      >
        <Container>{renderHomeContent()}</Container>
      </Box>
    </Box>
  );
};

export default Home;
