import { Request, Response } from "express";
import Goods from "../../models/goods";

export const getGoodsByFarmer = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const goods = await Goods.find({ farmer: id }).populate(
      "farmer",
      "name email"
    );

    res.status(200).json({
      success: true,
      goods,
    });
  } catch (error) {
    console.error("Error fetching goods by farmer:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch goods for the farmer",
    });
  }
};
