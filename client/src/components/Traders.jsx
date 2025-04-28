import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import axiosInstance from "../api/axios";

const TradersList = () => {
  const [traders, setTraders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTraders();
  }, []);

  const fetchTraders = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axiosInstance.get("/getUseryByRole/trader", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTraders(response.data.users);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch traders:", error);
      setLoading(false);
    }
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={3}>
        Traders List
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : (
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
                  <strong>Email</strong>
                </TableCell>
                <TableCell>
                  <strong>Phone</strong>
                </TableCell>
                <TableCell>
                  <strong>Address</strong>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {traders.length > 0 ? (
                traders.map((trader, index) => (
                  <TableRow key={trader._id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{trader.name}</TableCell>
                    <TableCell>{trader.email}</TableCell>
                    <TableCell>{trader.phone}</TableCell>
                    <TableCell>{trader.address}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No traders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default TradersList;
