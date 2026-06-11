import { Request, Response } from "express";
import TransportBooking from "../../models/transportBooking";

export const getBookingsByTransporterId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const bookings = await TransportBooking.find({ transporter: id })
      .populate("farmer", "name phone")
      .populate("transporter", "name phone")
      .exec();

    if (!bookings || bookings.length === 0) {
      return res
        .status(404)
        .json({ message: "No bookings found for this transporter" });
    }

    return res.status(200).json({ bookings });
  } catch (error) {
    console.error("Error retrieving bookings:", error);
    return res
      .status(500)
      .json({ message: "Server error", error: (error as Error).message });
  }
};
