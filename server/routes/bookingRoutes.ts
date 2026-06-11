import express from "express";
import {
  createTransportBooking,
  getAllTransportBookings,
  getTransportBookingById,
  updateTransportBooking,
  deleteTransportBooking,
} from "../controllers/transportBooking/bookingController";
import { getBookingsByTransporterId } from "../controllers/transportBooking/getBookingByTransporterId";
import { getBookingsByFarmerId } from "../controllers/transportBooking/getBookingsByFarmerId";

const router = express.Router();

router.get("/getBookingsByFarmerId/:id", getBookingsByFarmerId);
router.get("/getBookingsByTransporterId/:id", getBookingsByTransporterId);
router.post("/book", createTransportBooking);
router.get("/bookings", getAllTransportBookings);
router.get("/bookings/:id", getTransportBookingById);
router.patch("/bookings/:id", updateTransportBooking);
router.delete("/bookings/:id", deleteTransportBooking);

export default router;
