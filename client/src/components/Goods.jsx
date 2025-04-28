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

const Goods = () => {
  const [goods, setGoods] = useState([]);
  const [openGoodsModal, setOpenGoodsModal] = useState(false);
  const [openOrderModal, setOpenOrderModal] = useState(false);
  const [currentGood, setCurrentGood] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    pricePerUnit: "",
    unit: "kg",
    description: "",
    available: true,
  });
  const [orderData, setOrderData] = useState({
    quantity: 1,
    deliveryAddress: "",
    deliveryDate: "",
  });

  useEffect(() => {
    fetchGoods();
  }, []);

  const fetchGoods = async () => {
    try {
      const token = localStorage.getItem("token");
      const id = localStorage.getItem("id");
      const role = localStorage.getItem("userRole");
      const url = role === "farmer" ? `/getFarmerGoods/${id}` : "/getAllGoods";
      const response = await axiosInstance.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGoods(response.data.goods);
    } catch (error) {
      console.error("Failed to fetch goods:", error);
    }
  };

  const handleOpenGoodsModal = (good = null) => {
    if (good) {
      setCurrentGood(good);
      setFormData({
        name: good.name,
        quantity: good.quantity,
        pricePerUnit: good.pricePerUnit,
        unit: good.unit,
        description: good.description,
        available: good.available,
      });
    } else {
      setCurrentGood(null);
      setFormData({
        name: "",
        quantity: "",
        pricePerUnit: "",
        unit: "kg",
        description: "",
        available: true,
      });
    }
    setOpenGoodsModal(true);
  };

  const handleCloseGoodsModal = () => {
    setOpenGoodsModal(false);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const id = localStorage.getItem("id");
    try {
      if (currentGood) {
        await axiosInstance.patch(`/goods/${currentGood._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axiosInstance.post(
          "/createGoods",
          { ...formData, farmer: id },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }
      fetchGoods();
      handleCloseGoodsModal();
    } catch (error) {
      console.error("Failed to submit form:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this good?")) {
      try {
        const token = localStorage.getItem("token");
        await axiosInstance.delete(`/goods/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchGoods();
      } catch (error) {
        console.error("Failed to delete good:", error);
      }
    }
  };

  const handleOpenOrderModal = (good) => {
    setCurrentGood(good);
    setOrderData({
      quantity: 1,
      deliveryAddress: "",
      deliveryDate: "",
    });
    setOpenOrderModal(true);
  };

  const handleCloseOrderModal = () => {
    setOpenOrderModal(false);
  };

  const handleOrderChange = (e) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const traderId = localStorage.getItem("id");

    try {
      await axiosInstance.post(
        "/purchase-orders",
        {
          trader: traderId,
          goods: currentGood._id,
          quantity: orderData.quantity,
          pricePerUnit: currentGood.pricePerUnit,
          totalAmount: orderData.quantity * currentGood.pricePerUnit,
          deliveryAddress: orderData.deliveryAddress,
          deliveryDate: orderData.deliveryDate,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Order placed successfully!");
      setOpenOrderModal(false);
    } catch (error) {
      console.error("Failed to place order:", error);
      alert("Failed to place order!");
    }
  };

  const role = localStorage.getItem("userRole");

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
          Goods List
        </Typography>
        {role === "farmer" && (
          <Button
            variant="contained"
            color="primary"
            onClick={() => handleOpenGoodsModal()}
          >
            Add Goods
          </Button>
        )}
      </Box>

      {/* Goods Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>
                <strong>Sr No</strong>
              </TableCell>
              <TableCell>
                <strong>Name</strong>
              </TableCell>
              <TableCell>
                <strong>Quantity</strong>
              </TableCell>
              <TableCell>
                <strong>Price / Unit</strong>
              </TableCell>
              <TableCell>
                <strong>Unit</strong>
              </TableCell>
              <TableCell>
                <strong>Description</strong>
              </TableCell>
              <TableCell>
                <strong>Available</strong>
              </TableCell>
              {role !== "farmer" && (
                <>
                  <TableCell>
                    <strong>Farmer Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Farmer Phone No</strong>
                  </TableCell>
                </>
              )}
              <TableCell align="center">
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {goods.length > 0 ? (
              goods.map((good, index) => (
                <TableRow key={good._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{good.name}</TableCell>
                  <TableCell>{good.quantity}</TableCell>
                  <TableCell>₹{good.pricePerUnit}</TableCell>
                  <TableCell>{good.unit}</TableCell>
                  <TableCell>{good.description || "N/A"}</TableCell>
                  <TableCell>{good.available ? "Yes" : "No"}</TableCell>
                  {role !== "farmer" && (
                    <>
                      <TableCell>{good.farmer?.name || "N/A"}</TableCell>
                      <TableCell>{good.farmer?.phone || "N/A"}</TableCell>
                    </>
                  )}

                  <TableCell align="center">
                    {role === "farmer" && (
                      <>
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => handleOpenGoodsModal(good)}
                          >
                            <CiEdit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => handleDelete(good._id)}
                          >
                            <AiFillDelete />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}

                    {role === "trader" && (
                      <Tooltip title="Order">
                        <span>
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() => handleOpenOrderModal(good)}
                          >
                            Order
                          </Button>
                        </span>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  No goods found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Goods Modal */}
      <Modal open={openGoodsModal} onClose={handleCloseGoodsModal}>
        <Box
          component="form"
          onSubmit={handleFormSubmit}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" mb={2}>
            {currentGood ? "Edit Good" : "Add Good"}
          </Typography>

          <TextField
            label="Name"
            name="name"
            fullWidth
            margin="normal"
            value={formData.name}
            onChange={handleFormChange}
            required
          />
          <TextField
            label="Quantity"
            name="quantity"
            type="number"
            fullWidth
            margin="normal"
            value={formData.quantity}
            onChange={handleFormChange}
            required
          />
          <TextField
            label="Price Per Unit"
            name="pricePerUnit"
            type="number"
            fullWidth
            margin="normal"
            value={formData.pricePerUnit}
            onChange={handleFormChange}
            required
          />
          <TextField
            label="Unit"
            name="unit"
            fullWidth
            margin="normal"
            value={formData.unit}
            onChange={handleFormChange}
          />
          <TextField
            label="Description"
            name="description"
            fullWidth
            margin="normal"
            value={formData.description}
            onChange={handleFormChange}
          />
          <FormControlLabel
            control={
              <Checkbox
                name="available"
                checked={formData.available}
                onChange={handleFormChange}
              />
            }
            label="Available"
          />

          <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained" color="primary">
              {currentGood ? "Update" : "Add"}
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* Order Modal */}
      <Modal open={openOrderModal} onClose={handleCloseOrderModal}>
        <Box
          component="form"
          onSubmit={handleOrderSubmit}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" mb={2}>
            Place Order
          </Typography>

          <TextField
            label="Quantity"
            name="quantity"
            type="number"
            fullWidth
            margin="normal"
            value={orderData.quantity}
            onChange={handleOrderChange}
            required
          />
          <TextField
            label="Delivery Address"
            name="deliveryAddress"
            fullWidth
            margin="normal"
            value={orderData.deliveryAddress}
            onChange={handleOrderChange}
            required
          />
          <TextField
            label="Delivery Date"
            name="deliveryDate"
            type="date"
            fullWidth
            margin="normal"
            value={orderData.deliveryDate}
            onChange={handleOrderChange}
            InputLabelProps={{
              shrink: true,
            }}
            required
          />

          <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained" color="success">
              Place Order
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Goods;
