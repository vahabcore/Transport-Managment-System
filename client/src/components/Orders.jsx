import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import axiosInstance from "../api/axios";

const PurchaseOrdersTable = () => {
  const [orders, setOrders] = useState([]);
  const [userRole, setUserRole] = useState("");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editData, setEditData] = useState({
    quantity: "",
    pricePerUnit: "",
    deliveryAddress: "",
    deliveryDate: "",
  });

  useEffect(() => {
    fetchOrders();
    const role = localStorage.getItem("userRole");
    setUserRole(role || "");
  }, []);

 const fetchOrders = async () => {
   try {
     const token = localStorage.getItem("token"); // Retrieve token from localStorage
     const id = localStorage.getItem("id"); // Retrieve user id from localStorage
     const role = localStorage.getItem("userRole");
     // Determine URL based on user role (farmer or trader)
    //  console.log("userRole :", userRole);
     let url =
       role === "farmer"
         ? `/getPurchaseOrdersByFarmer/${id}` // If farmer, fetch purchase orders by farmer
         : `/trader-purchase-orders/${id}`; // If trader, fetch purchase orders by trader

    //  console.log(url); // Logging the URL for debugging

     // Make the request to the server with the Authorization header
     const res = await axiosInstance.get(url, {
       headers: { Authorization: `Bearer ${token}` },
     });

     // Check if the response contains purchase orders and update the state
     if (res.data && res.data.purchaseOrders) {
    //    console.log(res.data.purchaseOrders); // Debugging response data
       setOrders(res.data.purchaseOrders); // Update state with fetched purchase orders
     } else {
       console.error("No purchase orders found in the response.");
     }
   } catch (error) {
     console.error("Failed to fetch orders:", error); // Logging errors if the request fails
   }
 };


  const handleEditClick = (order) => {
    setEditData(order);
    setEditModalOpen(true);
  };

  const handleDeleteClick = async (orderId) => {
    try {
      const token = localStorage.getItem("token");
      await axiosInstance.delete(`/purchase-orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOrders();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axiosInstance.patch(
        `/purchase-orders/${orderId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders();
    } catch (error) {
      console.error("Status update failed:", error);
    }
  };

 const handleModalChange = (e) => {
   const { name, value } = e.target;
   const numericValue =
     name === "quantity" || name === "pricePerUnit" ? Number(value) : value;

   setEditData((prev) => {
     const updatedData = {
       ...prev,
       [name]: numericValue,
     };
     if (name === "quantity" || name === "pricePerUnit") {
       updatedData.totalAmount =
         Number(updatedData.quantity) * Number(updatedData.pricePerUnit);
     }
     return updatedData;
   });
 };


  const handleModalSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axiosInstance.patch(
        `/purchase-orders/${editData._id}`,
        {
          quantity: editData.quantity,
          pricePerUnit: editData.pricePerUnit,
          totalAmount: editData.totalAmount,
          deliveryAddress: editData.deliveryAddress,
          deliveryDate: editData.deliveryDate,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setEditModalOpen(false);
      fetchOrders();
    } catch (error) {
      console.error("Failed to update:", error);
    }
  };

  return (
    <Box p={3}>
        <Typography variant="h5" fontWeight="bold" mb={3}>
                Orders List
              </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Goods</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Price/Unit</TableCell>
              <TableCell>Total Amount</TableCell>
              <TableCell>Delivery Address</TableCell>
              <TableCell>Delivery Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>
                {userRole === "trader" ? "Farmer Details" : "Trader Details"}
              </TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order._id}>
                <TableCell>{order.goods?.name}</TableCell>
                <TableCell>{order.quantity}</TableCell>
                <TableCell>₹{order.pricePerUnit}</TableCell>
                <TableCell>₹{order.totalAmount}</TableCell>
                <TableCell>{order.deliveryAddress}</TableCell>
                <TableCell>
                  {new Date(order.deliveryDate).toLocaleDateString()}
                </TableCell>
                <TableCell style={{ textTransform: "capitalize" }}>
                  {order.status}
                </TableCell>
                <TableCell>
                  {userRole === "trader" ? (
                    <>
                      <Typography>{order.goods?.farmer.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {order.goods?.farmer?.phone}
                      </Typography>
                    </>
                  ) : (
                    <>
                      <Typography>{order.trader?.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {order.trader?.phone}
                      </Typography>
                    </>
                  )}
                </TableCell>
                <TableCell align="center">
                  {userRole === "trader" ? (
                    <>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleEditClick(order)}
                        sx={{ mr: 1 }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={() => handleDeleteClick(order._id)}
                      >
                        Delete
                      </Button>
                    </>
                  ) : (
                    <>
                      {order.status === "pending" && (
                        <>
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() =>
                              handleStatusUpdate(order._id, "confirmed")
                            }
                            sx={{ mr: 1 }}
                          >
                            Confirm
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onClick={() =>
                              handleStatusUpdate(order._id, "cancelled")
                            }
                          >
                            Cancel
                          </Button>
                        </>
                      )}

                      {order.status === "confirmed" && (
                        <>
                          <Button
                            variant="contained"
                            color="info"
                            size="small"
                            onClick={() =>
                              handleStatusUpdate(order._id, "shipped")
                            }
                            sx={{ mr: 1 }}
                          >
                            Shipped
                          </Button>
                          <Button
                            variant="contained"
                            color="warning"
                            size="small"
                            onClick={() =>
                              handleStatusUpdate(order._id, "delivered")
                            }
                          >
                            Delivered
                          </Button>
                        </>
                      )}

                      {order.status === "shipped" && (
                        <>
                          <Button
                            variant="contained"
                            color="info"
                            size="small"
                            disabled
                            onClick={() =>
                              handleStatusUpdate(order._id, "shipped")
                            }
                            sx={{ mr: 1 }}
                          >
                            Shipped
                          </Button>
                          <Button
                            variant="contained"
                            color="warning"
                            size="small"
                            onClick={() =>
                              handleStatusUpdate(order._id, "delivered")
                            }
                          >
                            Delivered
                          </Button>
                        </>
                      )}
                      {order.status === "delivered" && (
                        <>
                          <Button
                            variant="contained"
                            color="info"
                            size="small"
                            disabled
                            onClick={() =>
                              handleStatusUpdate(order._id, "shipped")
                            }
                            sx={{ mr: 1 }}
                          >
                            Shipped
                          </Button>
                          <Button
                            variant="contained"
                            color="warning"
                            size="small"
                            disabled
                            onClick={() =>
                              handleStatusUpdate(order._id, "delivered")
                            }
                          >
                            Delivered
                          </Button>
                        </>
                      )}
                      {order.status === "cancelled" && (
                        <>
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            disabled
                            sx={{ mr: 1 }}
                          >
                            Confirm
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            disabled
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Modal */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)}>
        <DialogTitle>Edit Order</DialogTitle>
        <form onSubmit={handleModalSubmit}>
          <DialogContent dividers>
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="Quantity"
                type="number"
                name="quantity"
                value={editData.quantity}
                onChange={handleModalChange}
                fullWidth
                required
              />
              <TextField
                label="Price Per Unit"
                type="number"
                name="pricePerUnit"
                value={editData.pricePerUnit}
                onChange={handleModalChange}
                fullWidth
                required
              />
              <TextField
                label="Delivery Address"
                type="text"
                name="deliveryAddress"
                value={editData.deliveryAddress}
                onChange={handleModalChange}
                fullWidth
                required
              />
              <TextField
                label="Delivery Date"
                type="date"
                name="deliveryDate"
                value={editData.deliveryDate?.split("T")[0] || ""}
                onChange={handleModalChange}
                fullWidth
                InputLabelProps={{ shrink: true }}
                required
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditModalOpen(false)} variant="outlined">
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              Update
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default PurchaseOrdersTable;
