import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Tooltip,
  Modal,
  TextField,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { CiEdit } from "react-icons/ci";
import { AiFillDelete } from "react-icons/ai";
import axiosInstance from "../api/axios";

const TransportersTable = () => {
  const [transporters, setTransporters] = useState([]);
  const [role, setRole] = useState("");
  const [userId, setUserId] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentTransporter, setCurrentTransporter] = useState({
    vehicleNumber: "",
    vehicleType: "",
    transportRatePerKm: "",
    available: false,
  });

  const [openRequestModal, setOpenRequestModal] = useState(false);
  const [requestData, setRequestData] = useState({
    pickupLocation: "",
    dropLocation: "",
    distanceInKm: "",
    transportRatePerKm: "",
  });

  useEffect(() => {
    const storedRole = localStorage.getItem("userRole");
    const storedId = localStorage.getItem("id");
    setRole(storedRole);
    setUserId(storedId);
    fetchTransporters(storedRole, storedId);
  }, []);

  const fetchTransporters = async (storedRole, userId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      let url = "/getAllTransporters";
      if (storedRole === "transporter" && userId) {
        url = `/getTransporterByUser/${userId}`;
      }

      const response = await axiosInstance.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTransporters(response.data?.transporters || []);
    } catch (error) {
      console.error(
        "Failed to fetch transporters:",
        error?.response?.data || error.message
      );
    }
  };

  const handleAdd = () => {
    setIsEditMode(false);
    setCurrentTransporter({
      vehicleNumber: "",
      vehicleType: "",
      transportRatePerKm: "",
      available: false,
    });
    setOpenModal(true);
  };

  const handleEdit = (id) => {
    const transporter = transporters.find((t) => t._id === id);
    if (transporter) {
      setIsEditMode(true);
      setCurrentTransporter({ ...transporter });
      setOpenModal(true);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this transporter?")) {
      try {
        const token = localStorage.getItem("token");
        await axiosInstance.delete(`/deleteTransporter/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchTransporters(role, userId);
      } catch (error) {
        console.error("Failed to delete transporter:", error);
      }
    }
  };

  const handleRequest = (transporter) => {
    setRequestData({
      pickupLocation: "",
      dropLocation: "",
      distanceInKm: "",
      transportRatePerKm: transporter.transportRatePerKm,
    });
    setCurrentTransporter(transporter);
    setOpenRequestModal(true);
  };

  const handleRequestChange = (e) => {
    const { name, value } = e.target;
    setRequestData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const loggedInUserId = localStorage.getItem("id");

      const requestPayload = {
        farmer: loggedInUserId,
        transporter: currentTransporter._id,
        ...requestData,
        totalCost: requestData.distanceInKm * requestData.transportRatePerKm,
      };

      await axiosInstance.post("/book", requestPayload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOpenRequestModal(false);
      alert("Request sent successfully.");
    } catch (error) {
      console.error("Failed to send transport request:", error);
    }
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCurrentTransporter((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const loggedInUserId = localStorage.getItem("id");

      const transporterData = {
        ...currentTransporter,
        user: loggedInUserId,
      };

      if (isEditMode) {
        await axiosInstance.patch(
          `/editTransporter/${currentTransporter._id}`,
          transporterData,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      } else {
        await axiosInstance.post("/createtransporter", transporterData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setOpenModal(false);
      fetchTransporters(role, userId);
    } catch (error) {
      console.error("Failed to submit transporter:", error);
    }
  };

  return (
    <Box sx={{ padding: 3 }}>
      {/* Top Bar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Transporters List
        </Typography>
        {role === "transporter" && (
          <Button variant="contained" color="primary" onClick={handleAdd}>
            Add Vehicle
          </Button>
        )}
      </Box>

      {/* Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>
                <strong>Sr No</strong>
              </TableCell>
              {role !== "transporter" && (
                <>
                  <TableCell>
                    <strong>Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Phone</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Address</strong>
                  </TableCell>
                </>
              )}
              <TableCell>
                <strong>Vehicle Number</strong>
              </TableCell>
              <TableCell>
                <strong>Vehicle Type</strong>
              </TableCell>
              <TableCell>
                <strong>Rate per Km</strong>
              </TableCell>
              <TableCell>
                <strong>Available</strong>
              </TableCell>
              <TableCell align="center">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {transporters.length > 0 ? (
              transporters.map((transporter, index) => (
                <TableRow key={transporter._id}>
                  <TableCell>{index + 1}</TableCell>
                  {role !== "transporter" && (
                    <>
                      <TableCell>{transporter.user?.name || "N/A"}</TableCell>
                      <TableCell>{transporter.user?.phone || "N/A"}</TableCell>
                      <TableCell>
                        {transporter.user?.address || "N/A"}
                      </TableCell>
                    </>
                  )}
                  <TableCell>{transporter.vehicleNumber}</TableCell>
                  <TableCell>{transporter.vehicleType}</TableCell>
                  <TableCell>₹{transporter.transportRatePerKm}/km</TableCell>
                  <TableCell>{transporter.available ? "Yes" : "No"}</TableCell>
                  <TableCell align="center">
                    {role !== "transporter" && (
                      <Tooltip title="Request" placement="top">
                        <Button
                          onClick={() => handleRequest(transporter)}
                          sx={{
                            backgroundColor: "#1976d2",
                            color: "white",
                            borderRadius: "8px",
                            padding: "8px 16px",
                            fontWeight: "bold",
                            "&:hover": {
                              backgroundColor: "#1565c0",
                              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            },
                          }}
                          variant="contained"
                        >
                          Request
                        </Button>
                      </Tooltip>
                    )}
                    {role === "transporter" && (
                      <>
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => handleEdit(transporter._id)}
                          >
                            <CiEdit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            color="secondary"
                            onClick={() => handleDelete(transporter._id)}
                          >
                            <AiFillDelete />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <Typography>No transporters available</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Modal */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Box
          sx={{
            backgroundColor: "white",
            padding: 3,
            width: 400,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            {isEditMode ? "Edit Transporter" : "Add Transporter"}
          </Typography>
          <form onSubmit={handleFormSubmit}>
            <TextField
              label="Vehicle Number"
              name="vehicleNumber"
              value={currentTransporter.vehicleNumber}
              onChange={handleFormChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              label="Vehicle Type"
              name="vehicleType"
              value={currentTransporter.vehicleType}
              onChange={handleFormChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              label="Rate per Km"
              name="transportRatePerKm"
              value={currentTransporter.transportRatePerKm}
              onChange={handleFormChange}
              fullWidth
              required
              type="number"
              sx={{ mb: 2 }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={currentTransporter.available}
                  onChange={handleFormChange}
                  name="available"
                />
              }
              label="Available"
            />
            <Box sx={{ mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                Submit
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>

      {/* Request Modal */}
      <Modal
        open={openRequestModal}
        onClose={() => setOpenRequestModal(false)}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Box
          sx={{
            backgroundColor: "white",
            padding: 3,
            width: 400,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Request Transport Service
          </Typography>
          <form onSubmit={handleRequestSubmit}>
            <TextField
              label="Pickup Location"
              name="pickupLocation"
              value={requestData.pickupLocation}
              onChange={handleRequestChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              label="Drop Location"
              name="dropLocation"
              value={requestData.dropLocation}
              onChange={handleRequestChange}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              label="Distance (in km)"
              name="distanceInKm"
              value={requestData.distanceInKm}
              onChange={handleRequestChange}
              fullWidth
              required
              type="number"
              sx={{ mb: 2 }}
            />
            <TextField
              label="Rate per Km"
              name="transportRatePerKm"
              value={requestData.transportRatePerKm}
              onChange={handleRequestChange}
              fullWidth
              required
              type="number"
              sx={{ mb: 2 }}
              disabled
            />
            <Box sx={{ mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
              >
                Send Request
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </Box>
  );
};

export default TransportersTable;
