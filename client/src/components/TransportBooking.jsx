import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Tooltip,
  Typography,
  Modal,
  TextField,
} from "@mui/material";
import { CiEdit } from "react-icons/ci";
import { AiFillDelete } from "react-icons/ai";
import axiosInstance from "../api/axios"; // Assuming you have axios setup

const TransportBookingTable = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState("");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editData, setEditData] = useState({
    _id: "",
    distanceInKm: Number,
    transportRatePerKm: Number,
    totalCost: Number,
  });

  useEffect(() => {
    fetchBookings();
    const role = localStorage.getItem("userRole");
    setUserRole(role);
  }, []);

  const fetchBookings = async () => {
    try {
      const id = localStorage.getItem("id");
      const role = localStorage.getItem("userRole");
      let apiUrl = "";

      if (role === "farmer" || role ==="trader") {
        apiUrl = `/getBookingsByFarmerId/${id}`;
      } else if (role === "transporter") {
        apiUrl = `/getBookingsByTransporterId/${id}`;
      } else {
        console.error("Unsupported role for fetching bookings.");
        setLoading(false);
        return;
      }

      const response = await axiosInstance.get(apiUrl);
      setBookings(response.data.bookings);
      setLoading(false);
      // console.log(response.data.bookings);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      const token = localStorage.getItem("token");
      await axiosInstance.patch(
        `/bookings/${id}`,
        { bookingStatus: action },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookings(); // Refresh after action
    } catch (error) {
      console.error("Failed to update booking status:", error);
    }
  };

  const handleEdit = (booking) => {
    console.log(booking)
    setEditData({
      _id: booking._id,
      distanceInKm: booking.distanceInKm,
      transportRatePerKm: booking.transportRatePerKm,
      totalCost: booking.totalCost,
    });
    console.log(editData);
    setEditModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/bookings/${id}`);
      fetchBookings(); // Refresh after delete
    } catch (error) {
      console.error("Failed to delete booking:", error);
    }
  };

  const handleModalChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...editData, [name]: value };

    // Auto-calculate totalCost when distance or rate changes
    if (name === "distanceInKm" || name === "transportRatePerKm") {
      const distance =
        name === "distanceInKm" ? value : updatedData.distanceInKm;
      const rate =
        name === "transportRatePerKm" ? value : updatedData.transportRatePerKm;
      updatedData.totalCost = distance * rate;
    }

    setEditData(updatedData);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("editData._id:", editData._id);
      const token = localStorage.getItem("token");

      await axiosInstance.patch(
        `/bookings/${editData._id}`,
        {
          pickupLocation: editData.pickupLocation,
          dropLocation: editData.dropLocation,
          distanceInKm: editData.distanceInKm,
          transportRatePerKm: editData.transportRatePerKm,
          totalCost: editData.totalCost,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditModalOpen(false);
      fetchBookings(); // Refresh list
    } catch (error) {
      console.error("Failed to update booking:", error);
    }
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Transport Booking List
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>
                <strong>Sr No</strong>
              </TableCell>
              {userRole === "transporter" && (
                <TableCell>
                  <strong>Farmer</strong>
                </TableCell>
              )}
              {userRole !== "transporter" && (
                <TableCell>
                  <strong>Transporter</strong>
                </TableCell>
              )}
              <TableCell>
                <strong>Phone</strong>
              </TableCell>
              <TableCell>
                <strong>Pickup Location</strong>
              </TableCell>
              <TableCell>
                <strong>Drop Location</strong>
              </TableCell>
              <TableCell>
                <strong>Distance (Km)</strong>
              </TableCell>
              <TableCell>
                <strong>Total Cost</strong>
              </TableCell>
              <TableCell>
                <strong>Booking Status</strong>
              </TableCell>
              <TableCell>
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {bookings.length > 0 ? (
              bookings.map((booking, index) => {
                const isCompletedOrCancelled =
                  booking.bookingStatus === "completed" ||
                  booking.bookingStatus === "cancelled";

                return (
                  <TableRow key={booking._id}>
                    <TableCell>{index + 1}</TableCell>

                    {userRole === "transporter" && (
                      <>
                        <TableCell>{booking.farmer?.name || "N/A"}</TableCell>
                        <TableCell>{booking.farmer?.phone || "N/A"}</TableCell>
                      </>
                    )}
                    {userRole !== "transporter" && (
                      <>
                        <TableCell>
                          {booking.transporter?.name || "N/A"}
                        </TableCell>
                        <TableCell>
                          {booking.transporter?.phone || "N/A"}
                        </TableCell>
                      </>
                    )}
                    <TableCell>{booking.pickupLocation}</TableCell>
                    <TableCell>{booking.dropLocation}</TableCell>
                    <TableCell>{booking.distanceInKm}</TableCell>
                    <TableCell>₹{booking.totalCost}</TableCell>
                    <TableCell>{booking.bookingStatus}</TableCell>

                    <TableCell>
                      {userRole !== "transporter" && (
                        <Box display="flex" gap={1}>
                          <Tooltip title="Edit">
                            <Button
                              variant="contained"
                              color="info"
                              size="small"
                              onClick={() => handleEdit(booking)}
                              disabled={isCompletedOrCancelled}
                            >
                              <CiEdit />
                            </Button>
                          </Tooltip>

                          <Tooltip title="Delete">
                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                              onClick={() => handleDelete(booking._id)}
                            >
                              <AiFillDelete />
                            </Button>
                          </Tooltip>
                        </Box>
                      )}

                      {userRole === "transporter" && (
                        <Box display="flex" gap={1}>
                          <Tooltip title="Accept">
                            <span>
                              <Button
                                variant="contained"
                                color="primary"
                                size="small"
                                onClick={() =>
                                  handleAction(booking._id, "accepted")
                                }
                                disabled={
                                  isCompletedOrCancelled ||
                                  booking.bookingStatus !== "pending"
                                }
                              >
                                Accept
                              </Button>
                            </span>
                          </Tooltip>

                          <Tooltip title="Cancel">
                            <span>
                              <Button
                                variant="contained"
                                color="error"
                                size="small"
                                onClick={() =>
                                  handleAction(booking._id, "cancelled")
                                }
                                disabled={
                                  isCompletedOrCancelled ||
                                  booking.bookingStatus !== "pending"
                                }
                              >
                                Cancel
                              </Button>
                            </span>
                          </Tooltip>

                          <Tooltip title="Complete">
                            <span>
                              <Button
                                variant="contained"
                                color="success"
                                size="small"
                                onClick={() =>
                                  handleAction(booking._id, "completed")
                                }
                                disabled={booking.bookingStatus !== "accepted"}
                              >
                                Complete
                              </Button>
                            </span>
                          </Tooltip>
                        </Box>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  No bookings found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* --------- Edit Modal --------- */}
      <Modal open={editModalOpen} onClose={() => setEditModalOpen(false)}>
        <Box
          sx={{
            width: 400,
            p: 4,
            backgroundColor: "white",
            borderRadius: 2,
            mx: "auto",
            mt: "10%",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h6">Edit Booking</Typography>
          <TextField
            type="number"
            label="Distance (Km)"
            name="distanceInKm"
            value={editData.distanceInKm}
            onChange={handleModalChange}
            fullWidth
          />
          <TextField
            label="Pickup Location"
            name="pickupLocation"
            value={editData.pickupLocation}
            onChange={handleModalChange}
            fullWidth
          />
          <TextField
            label="Drop Location"
            name="dropLocation"
            value={editData.dropLocation}
            onChange={handleModalChange}
            fullWidth
          />
          <TextField
            label="Rate Per Km"
            name="transportRatePerKm"
            value={editData.transportRatePerKm}
            // onChange={handleModalChange}
            InputProps={{
              readOnly: true,
            }}
            fullWidth
          />
          <TextField
            label="Total Cost"
            name="totalCost"
            value={editData.totalCost}
            InputProps={{
              readOnly: true,
            }}
            fullWidth
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleModalSubmit}
          >
            Save Changes
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default TransportBookingTable;
