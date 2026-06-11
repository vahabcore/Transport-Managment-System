import express from "express";
import {
  createPurchaseOrder,
  getAllPurchaseOrders,
  getPurchaseOrderById,
  updatePurchaseOrder,
  deletePurchaseOrder,
} from "../controllers/purchaseOrder/purchaseOrderController";
import { getPurchaseOrdersByFarmer } from "../controllers/purchaseOrder/purchaseOrdersByFarmerId";

const router = express.Router();

router.get("/getPurchaseOrdersByFarmer/:id", getPurchaseOrdersByFarmer);
router.post("/purchase-orders", createPurchaseOrder);
router.get("/trader-purchase-orders/:id", getAllPurchaseOrders);
router.get("/purchase-orders/:id", getPurchaseOrderById);
router.patch("/purchase-orders/:id", updatePurchaseOrder);
router.delete("/purchase-orders/:id", deletePurchaseOrder);

export default router;
