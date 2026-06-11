import express from "express";
import {
  createTransporter,
  getAllTransporters,
  getTransporterById,
  updateTransporter,
  deleteTransporter,
} from "../controllers/transporter/transporterController";
import { getTransporterByUserId } from "../controllers/transporter/getTransporterByuser";

const router = express.Router();

router.get("/getTransporterByUser/:id", getTransporterByUserId);
router.post("/createtransporter", createTransporter);
router.get("/getAllTransporters", getAllTransporters);
router.get("/transporter/:id", getTransporterById);
router.patch("/editTransporter/:id", updateTransporter);
router.delete("/deleteTransporter/:id", deleteTransporter);

export default router;
