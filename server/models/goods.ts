import mongoose, { Schema, Document, Types } from "mongoose";

export interface IGoods extends Document {
  farmer: Types.ObjectId;
  name: string;
  quantity: number;
  pricePerUnit: number;
  unit: "kg" | "quintal" | "ton";
  description: string;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const goodsSchema: Schema = new Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    pricePerUnit: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      enum: ["kg", "quintal", "ton"],
      default: "kg",
    },
    description: {
      type: String,
      default: "",
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Goods = mongoose.model<IGoods>("Goods", goodsSchema);
export default Goods;
