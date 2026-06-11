import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPurchaseOrder extends Document {
  trader: Types.ObjectId;
  goods: Types.ObjectId;
  quantity: number;
  pricePerUnit: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  deliveryAddress: string;
  deliveryDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const purchaseOrderSchema: Schema = new Schema(
  {
    trader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    goods: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Goods",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    pricePerUnit: {
      type: Number,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    deliveryAddress: {
      type: String,
      required: true,
    },
    deliveryDate: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

const Purchase = mongoose.model<IPurchaseOrder>("Purchase", purchaseOrderSchema);
export default Purchase;
