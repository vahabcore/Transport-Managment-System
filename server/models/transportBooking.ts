import mongoose, { Schema, Document, Types } from "mongoose";

export interface ITransportBooking extends Document {
  farmer: Types.ObjectId;
  transporter: Types.ObjectId;
  pickupLocation: string;
  dropLocation: string;
  distanceInKm: number;
  transportRatePerKm?: number;
  totalCost: number;
  bookingStatus: "pending" | "accepted" | "completed" | "cancelled" | "in-transit";
  paymentStatus: string;
  currentLocation?: {
    lat: number;
    lng: number;
    updatedAt: Date;
  };
  optimizedRoute?: {
    path: string[];
    steps: any[];
    totalDistance: number;
    totalDuration: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const transportBookingSchema: Schema = new Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    transporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    pickupLocation: {
      type: String,
      required: true,
    },
    dropLocation: {
      type: String,
      required: true,
    },
    distanceInKm: {
      type: Number,
      required: true,
    },
    transportRatePerKm: {
      type: Number,
    },
    totalCost: {
      type: Number,
      required: true,
    },
    bookingStatus: {
      type: String,
      enum: ["pending", "accepted", "completed", "cancelled", "in-transit"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      default: "pending",
    },
    currentLocation: {
      lat: Number,
      lng: Number,
      updatedAt: { type: Date, default: Date.now }
    },
    optimizedRoute: {
      path: [String],
      steps: [Schema.Types.Mixed],
      totalDistance: Number,
      totalDuration: Number
    }
  },
  { timestamps: true }
);

const Booking = mongoose.model<ITransportBooking>("Booking", transportBookingSchema);
export default Booking;
