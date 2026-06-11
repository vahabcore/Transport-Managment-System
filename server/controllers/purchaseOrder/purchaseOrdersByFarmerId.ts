import { Request, Response } from "express";
import Purchase from "../../models/purchaseOrder";
import Goods from "../../models/goods";

export const getPurchaseOrdersByFarmer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const goods = await Goods.find({ farmer: id }).select("_id");

    if (!goods.length) {
      return res
        .status(404)
        .json({ message: "No goods found for this farmer." });
    }

    const purchaseOrders = await Purchase.find({
      goods: { $in: goods.map((g) => g._id) },
    })
      .populate({
        path: "goods",
        select: "name quantity pricePerUnit",
        populate: {
          path: "farmer",
          select: "name phone",
        },
      })
      .populate("trader", "name phone")
      .sort({ createdAt: -1 });

    if (!purchaseOrders.length) {
      return res
        .status(404)
        .json({ message: "No purchase orders found for this farmer." });
    }

    return res.status(200).json({
      message: "Purchase orders fetched successfully.",
      purchaseOrders,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};
