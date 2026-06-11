import { Request, Response } from "express";
import TransportBooking from "../../models/transportBooking";

export const getBookingsByFarmerId = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const bookings = await TransportBooking.find({ farmer: id })
      .populate("farmer", "name email phone")
      .populate("transporter", "vehicleNumber name phone");

    res.status(200).json({ success: true, bookings });
  } catch (error) {
    console.error("Error fetching bookings by farmer ID:", error);
    res
      .status(500)
      .json({
        success: false,
        message: "Server error while fetching bookings",
      });
  }
};
