import { Router } from "express";
import { placeOrder, getOrders } from "../controllers/orderController.js";

const router = Router();
router.post("/", placeOrder);
router.get("/", getOrders);

export default router;
