import express from "express";
import {
  createGoods,
  getAllGoods,
  getGoodsById,
  updateGoods,
  deleteGoods,
} from "../controllers/goods/goodsController";
import { getGoodsByFarmer } from "../controllers/goods/getGoodsByFarmerId";

const router = express.Router();

router.post("/createGoods", createGoods);
router.get("/getAllGoods", getAllGoods);
router.get("/goods/:id", getGoodsById);
router.patch("/goods/:id", updateGoods);
router.delete("/goods/:id", deleteGoods);
router.get('/getFarmerGoods/:id', getGoodsByFarmer);

export default router;
