import mongoose, { Schema, Document, Types } from "mongoose";

export interface ITransporter extends Document {
  user: Types.ObjectId;
  transportRatePerKm: number;
  vehicleNumber: string;
  vehicleType: string;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const transporterSchema: Schema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    transportRatePerKm: {
      type: Number,
      required: true,
    },
    vehicleNumber: {
      type: String,
      required: true,
    },
    vehicleType: {
      type: String,
      required: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Transporter = mongoose.model<ITransporter>("Transporter", transporterSchema);
export default Transporter;
