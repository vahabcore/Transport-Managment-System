import { Request, Response } from "express";
import User from "../../models/user";

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      message: "All users fetched successfully.",
      users,
    });
  } catch (error) {
    console.error("Get All Users error:", error);
    res.status(500).json({ message: "Server error while fetching users." });
  }
};
