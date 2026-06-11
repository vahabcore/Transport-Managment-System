import { Request, Response } from "express";
import TransportBooking from "../../models/transportBooking";
import Transporter from "../../models/transporter";
import { optimizeRoute } from "../../services/routeService";

export const createTransportBooking = async (req: Request, res: Response) => {
  try {
    const {
      transporter,
      farmer,
      pickupLocation,
      dropLocation,
      distanceInKm,
      transportRatePerKm,
    } = req.body;

    if (
      !transporter ||
      !pickupLocation ||
      !dropLocation ||
      !distanceInKm ||
      !transportRatePerKm
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const transporterDetails = await Transporter.findById(transporter);
    if (!transporterDetails) {
      return res.status(404).json({ message: "Transporter not found." });
    }

    const totalCost = distanceInKm * transportRatePerKm;

    // Optimize Route
    const optimizedRoute = await optimizeRoute(pickupLocation, dropLocation);

    const newBooking = new TransportBooking({
      transporter: transporterDetails.user,
      farmer,
      pickupLocation,
      dropLocation,
      distanceInKm,
      transportRatePerKm,
      totalCost,
      bookingStatus: "pending",
      optimizedRoute: {
        path: optimizedRoute.path,
        steps: optimizedRoute.steps,
        totalDistance: optimizedRoute.totalDistance,
        totalDuration: optimizedRoute.totalDuration
      }
    });

    await newBooking.save();

    res.status(201).json({
      message: "Transport booking created successfully.",
      booking: newBooking,
    });
  } catch (error) {
    console.error("Create Transport Booking error:", error);
    res
      .status(500)
      .json({ message: "Server error while creating transport booking." });
  }
};

export const getAllTransportBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await TransportBooking.find()
      .populate("transporter", "vehicleNumber vehicleType")
      .populate("farmer", "name phone email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All transport bookings fetched successfully.",
      bookings,
    });
  } catch (error) {
    console.error("Get All Transport Bookings error:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching transport bookings." });
  }
};

export const getTransportBookingById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const booking = await TransportBooking.findById(id)
      .populate("transporter", "vehicleNumber vehicleType")
      .populate("farmer", "name phone email");

    if (!booking) {
      return res.status(404).json({ message: "Transport booking not found." });
    }

    res.status(200).json({
      message: "Transport booking fetched successfully.",
      booking,
    });
  } catch (error) {
    console.error("Get Transport Booking by ID error:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching transport booking." });
  }
};

export const updateTransportBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      bookingStatus,
      distanceInKm,
      transportRatePerKm,
      pickupLocation,
      dropLocation,
      paymentStatus,
      currentLocation
    } = req.body;

    const booking = await TransportBooking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: "Transport booking not found." });
    }

    if (bookingStatus) booking.bookingStatus = bookingStatus;
    if (distanceInKm !== undefined) booking.distanceInKm = distanceInKm;
    if (transportRatePerKm !== undefined)
      booking.transportRatePerKm = transportRatePerKm;
    if (pickupLocation) booking.pickupLocation = pickupLocation;
    if (dropLocation) booking.dropLocation = dropLocation;
    if (paymentStatus) booking.paymentStatus = paymentStatus;
    if (currentLocation) booking.currentLocation = currentLocation;

    if (
      typeof booking.distanceInKm === "number" &&
      !isNaN(booking.distanceInKm) &&
      typeof booking.transportRatePerKm === "number" &&
      !isNaN(booking.transportRatePerKm)
    ) {
      booking.totalCost = booking.distanceInKm * booking.transportRatePerKm;
    }

    const updatedBooking = await booking.save();

    res.status(200).json({
      message: "Transport booking updated successfully.",
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("Update Transport Booking error:", error);
    res
      .status(500)
      .json({ message: "Server error while updating transport booking." });
  }
};

export const deleteTransportBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const booking = await TransportBooking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({ message: "Transport booking not found." });
    }

    res
      .status(200)
      .json({ message: "Transport booking deleted successfully." });
  } catch (error) {
    console.error("Delete Transport Booking error:", error);
    res
      .status(500)
      .json({ message: "Server error while deleting transport booking." });
  }
};
