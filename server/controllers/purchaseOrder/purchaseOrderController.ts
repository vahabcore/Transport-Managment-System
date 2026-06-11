import { Request, Response } from "express";
import Purchase from "../../models/purchaseOrder";
import Goods from "../../models/goods";

export const createPurchaseOrder = async (req: Request, res: Response) => {
  try {
    const {
      goods,
      quantity,
      pricePerUnit,
      deliveryAddress,
      deliveryDate,
      trader,
    } = req.body;

    if (
      !goods ||
      !quantity ||
      !pricePerUnit ||
      !deliveryAddress ||
      !deliveryDate
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const goodsDetails = await Goods.findById(goods);
    if (!goodsDetails) {
      return res.status(404).json({ message: "Goods not found." });
    }

    const totalAmount = quantity * pricePerUnit;

    const newPurchaseOrder = new Purchase({
      goods,
      trader,
      quantity,
      pricePerUnit,
      totalAmount,
      status: "pending",
      deliveryAddress,
      deliveryDate,
    });

    await newPurchaseOrder.save();

    res.status(201).json({
      message: "Purchase order created successfully.",
      purchaseOrder: newPurchaseOrder,
    });
  } catch (error) {
    console.error("Create Purchase Order error:", error);
    res
      .status(500)
      .json({ message: "Server error while creating purchase order." });
  }
};

export const getAllPurchaseOrders = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const purchaseOrders = await Purchase.find({ trader: id })
      .populate({
        path: "goods",
        select: "name quantity pricePerUnit farmer",
        populate: {
          path: "farmer",
          select: "name phone",
        },
      })
      .populate("trader", "name phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All purchase orders fetched successfully.",
      purchaseOrders,
    });
  } catch (error) {
    console.error("Get All Purchase Orders error:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching purchase orders." });
  }
};

export const getPurchaseOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const purchaseOrder = await Purchase.findById(id)
      .populate("goods", "name quantity pricePerUnit")
      .populate("trader", "name email phone");

    if (!purchaseOrder) {
      return res.status(404).json({ message: "Purchase order not found." });
    }

    res.status(200).json({
      message: "Purchase order fetched successfully.",
      purchaseOrder,
    });
  } catch (error) {
    console.error("Get Purchase Order by ID error:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching purchase order." });
  }
};

export const updatePurchaseOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, deliveryAddress, deliveryDate, quantity, pricePerUnit } =
      req.body;

    const purchaseOrder = await Purchase.findById(id);
    if (!purchaseOrder) {
      return res.status(404).json({ message: "Purchase order not found." });
    }

    if (status) purchaseOrder.status = status;
    if (deliveryAddress) purchaseOrder.deliveryAddress = deliveryAddress;
    if (deliveryDate) purchaseOrder.deliveryDate = new Date(deliveryDate);
    if (quantity) purchaseOrder.quantity = quantity;
    if (pricePerUnit) purchaseOrder.pricePerUnit = pricePerUnit;

    if (quantity || pricePerUnit) {
      purchaseOrder.totalAmount =
        purchaseOrder.quantity * purchaseOrder.pricePerUnit;
    }

    const updatedPurchaseOrder = await purchaseOrder.save();

    res.status(200).json({
      message: "Purchase order updated successfully.",
      purchaseOrder: updatedPurchaseOrder,
    });
  } catch (error) {
    console.error("Update Purchase Order error:", error);
    res
      .status(500)
      .json({ message: "Server error while updating purchase order." });
  }
};

export const deletePurchaseOrder = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const purchaseOrder = await Purchase.findByIdAndDelete(id);

    if (!purchaseOrder) {
      return res.status(404).json({ message: "Purchase order not found." });
    }

    res.status(200).json({ message: "Purchase order deleted successfully." });
  } catch (error) {
    console.error("Delete Purchase Order error:", error);
    res
      .status(500)
      .json({ message: "Server error while deleting purchase order." });
  }
};
