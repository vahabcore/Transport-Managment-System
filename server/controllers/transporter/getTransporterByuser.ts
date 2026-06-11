import { Request, Response } from "express";
import Transporter from "../../models/transporter";

export const getTransporterByUserId = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const transporters = await Transporter.find({ user: id }).populate("user");

    if (transporters.length === 0) {
      return res
        .status(404)
        .json({ message: "Transporter not found for the given user ID" });
    }

    res.status(200).json({ transporters });
  } catch (error) {
    console.error("Error fetching transporter by user id:", error);
    res.status(500).json({ message: "Server error" });
  }
};
